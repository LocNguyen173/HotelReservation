const db = require("../../db/knex");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} = require("firebase/storage");
const { app } = require("../../config/firebaseConfig");

// Khởi tạo Firebase Storage
const storage = getStorage(app);

// Hàm để tải ảnh lên Firebase Storage
async function uploadImageToFirebase(file) {
  const filename = `${Date.now()}_${file.originalname}`;
  const storageRef = ref(storage, `user_avatars/${filename}`);
  await uploadBytes(storageRef, file.buffer);
  return getDownloadURL(storageRef);
}

// Lấy tất cả người dùng (không phải admin)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await db("Users")
      .select(
        "user_id",
        "full_name",
        "email",
        "phone_number",
        "address",
        "created_at",
        "avatar_url",
        "is_active"
      )
      .where("role_id", "!=", 3); // Thêm điều kiện lọc role_id khác 3 (admin)
      
    if (users.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    } else {
      return res.status(200).json(users);
    }
  } catch (error) {
    console.error("Lỗi khi lấy người dùng:", error);
    return res
      .status(500)
      .json({ message: "Lỗi khi lấy người dùng", error: error.message });
  }
};

// Tạo người dùng mới
exports.createUser = async (req, res) => {
  const { full_name, email, phone_number, password, role_type, address } =
    req.body;

  if (!phone_number || !password || !role_type) {
    return res
      .status(400)
      .json({ message: "Số điện thoại, mật khẩu và loại vai trò là bắt buộc" });
  }

  let role_id;
  if (role_type === "Admin") {
    role_id = 3;
    if (!email) {
      return res
        .status(400)
        .json({ message: "Email là bắt buộc đối với tài khoản admin" });
    }
  } else if (role_type === "Customer") {
    role_id = 1;
    if (!full_name || !email) {
      return res
        .status(400)
        .json({
          message: "Họ tên và email là bắt buộc đối với tài khoản khách hàng",
        });
    }
  } else {
    return res.status(400).json({ message: "Loại vai trò không hợp lệ" });
  }

  try {
    // Kiểm tra xem role_id có tồn tại trong bảng Roles hay không
    const roleExists = await db("Roles").where({ role_id }).first();
    if (!roleExists) {
      return res.status(400).json({ message: "Vai trò không tồn tại" });
    }

    const existingUser = await db("Users")
      .where({ phone_number })
      .orWhere({ email })
      .first();

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email hoặc số điện thoại đã tồn tại" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      phone_number,
      password_hash: hashedPassword,
      role_id,
      address,
      is_active: true,
    };

    if (email) newUser.email = email;
    if (full_name) newUser.full_name = full_name;
    if (address) newUser.address = address;

    const result = await db("Users").insert(newUser);
    const newUserId = result[0];

    res
      .status(201)
      .json({ message: "Người dùng được tạo thành công", user_id: newUserId });
  } catch (error) {
    console.error("Lỗi khi tạo người dùng:", error);
    res
      .status(500)
      .json({ message: "Lỗi khi tạo người dùng", error: error.message });
  }
};

// Lấy thông tin người dùng theo ID
exports.getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    
    const user = await db("Users")
      .select(
        "user_id",
        "phone_number",
        "email",
        "full_name",
        "role_id",
        "created_at",
        "is_active",
        "address",
        "avatar_url"
      )
      .where("user_id", userId)
      .first();

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    // Thêm ảnh mặc định nếu avatar_url trống
    // if (!user.avatar_url) {
    //   user.avatar_url = "@/shared/assets/images/default-avatar.png"; // Thay thế bằng URL ảnh mặc định của bạn
    // }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Lỗi khi lấy thông tin người dùng:", error);
    return res.status(500).json({
      message: "Lỗi khi lấy thông tin người dùng",
      error: error.message,
    });
  }
};

// Cập nhật thông tin người dùng theo ID
exports.updateUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    const { phone_number, email, full_name, address, password } = req.body;
    // const avatar_url = req.file ? await uploadImageToFirebase(req.file) : null;

    // Kiểm tra user có tồn tại không
    const existingUser = await db("Users").where("user_id", userId).first();
    if (!existingUser) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    // Tạo object chứa các trường cần update
    const updateData = {};

    // Kiểm tra và thêm các trường được phép cập nhật
    if (phone_number) {
      // Kiểm tra số điện thoại đã tồn tại chưa (trừ user hiện tại)
      const phoneExists = await db("Users")
        .where("phone_number", phone_number)
        .whereNot("user_id", userId)
        .first();
      if (phoneExists) {
        return res.status(400).json({ message: "Số điện thoại đã tồn tại" });
      }
      updateData.phone_number = phone_number;
    }

    if (email) {
      // Kiểm tra email đã tồn tại chưa (trừ user hiện tại)
      const emailExists = await db("Users")
        .where("email", email)
        .whereNot("user_id", userId)
        .first();
      if (emailExists) {
        return res.status(400).json({ message: "Email đã tồn tại" });
      }
      updateData.email = email;
    }

    if (full_name) updateData.full_name = full_name;
    if (address) updateData.address = address;
    if (req.file) {
      const avatarUrl = await uploadImageToFirebase(req.file);
      updateData.avatar_url = avatarUrl;
    }

    // Nếu có cập nhật mật khẩu
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password_hash = hashedPassword;
    }

    // Thực hiện cập nhật
    await db("Users").where("user_id", userId).update(updateData);

    // Lấy thông tin user sau khi cập nhật
    const updatedUser = await db("Users")
      .select(
        "user_id",
        "phone_number",
        "email",
        "full_name",
        "address",
        "avatar_url"
      )
      .where("user_id", userId)
      .first();

    return res.status(200).json({
      message: "Cập nhật thông tin người dùng thành công",
      user: updatedUser
    });

  } catch (error) {
    console.error("Lỗi khi cập nhật thông tin người dùng:", error);
    return res.status(500).json({
      message: "Lỗi khi cập nhật thông tin người dùng",
      error: error.message
    });
  }
};

exports.updateUserAvatar = async (req, res) => {
  try {
    const userId = req.params.id;
    
    if (!req.file) {
      return res.status(400).json({ message: "Không tìm thấy file ảnh" });
    }

    const avatarUrl = await uploadImageToFirebase(req.file);
    
    await db("Users")
      .where("user_id", userId)
      .update({ avatar_url: avatarUrl });

    return res.status(200).json({
      message: "Cập nhật avatar thành công",
      avatar_url: avatarUrl
    });
  } catch (error) {
    console.error("Lỗi khi cập nhật avatar:", error);
    return res.status(500).json({
      message: "Lỗi khi cập nhật avatar",
      error: error.message
    });
  }
};

// Xóa người dùng theo ID (hard delete)
exports.deleteUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    // Kiểm tra user có tồn tại không
    const existingUser = await db("Users")
      .where("user_id", userId)
      .first();

    if (!existingUser) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    // Thực hiện xóa hoàn toàn user khỏi database
    const deletedCount = await db("Users")
      .where("user_id", userId)
      .del();

    if (deletedCount === 0) {
      return res.status(400).json({ message: "Không thể xóa người dùng" });
    }

    return res.status(200).json({
      message: "Xóa người dùng thành công",
      user_id: userId
    });

  } catch (error) {
    console.error("Lỗi khi xóa người dùng:", error);
    return res.status(500).json({
      message: "Lỗi khi xóa người dùng",
      error: error.message
    });
  }
};

// Đăng nhập
exports.login = async (req, res) => {
  const { phone_number, password } = req.body;

  if (!phone_number || !password) {
    return res
      .status(400)
      .json({ message: "Số điện thoại và mật khẩu là bắt buộc" });
  }

  try {
    const user = await db("Users")
      .join("Roles", "Users.role_id", "Roles.role_id")
      .where("Users.phone_number", phone_number)
      .select("Users.*", "Roles.role_name")
      .first();

    if (!user) {
      return res
        .status(401)
        .json({ message: "Thông tin đăng nhập không chính xác" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ message: "Thông tin đăng nhập không chính xác" });
    }

    console.log("JWT_SECRET:", process.env.JWT_SECRET); // Thêm dòng này

    const token = jwt.sign(
      {
        user_id: user.user_id,
        role_id: user.role_id,
        role_name: user.role_name,
        full_name: user.full_name,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    // truy van de lay ten vai tro
    const roles_name = await db("Roles")
      .where({ role_id: user.role_id })
      .first();
    res.json({
      message: "Đăng nhập thành công",
      user_id: user.user_id,
      role_name: user.role_name,
      full_name: user.full_name,
      token,
    });
  } catch (error) {
    console.error("Lỗi khi đăng nhập:", error);
    res
      .status(500)
      .json({ message: "Lỗi khi đăng nhập", error: error.message });
  }
};
