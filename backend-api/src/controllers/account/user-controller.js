const db = require("../../db/knex");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Lấy tất cả người dùng
exports.getAllUsers = async (req, res) => {
  try {
    const users = await db("Users").select(
      "user_id",
      "full_name",
      "email",
      "phone_number",
      "address",
      "created_at"
    );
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
