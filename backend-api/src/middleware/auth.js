const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    console.log("Checking auth middleware...");

    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "Không tìm thấy token xác thực" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token không hợp lệ" });
    }

    console.log("Token received:", token);

    // Lấy JWT_SECRET từ env
    const JWT_SECRET = process.env.JWT_SECRET || "b2112012";
    console.log("Using JWT_SECRET:", JWT_SECRET);

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log("Decoded token:", decoded);

    // Gán toàn bộ thông tin từ decoded token vào req.user
    req.user = decoded;

    console.log("Set user in request:", req.user);

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Token không hợp lệ" });
    }
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token đã hết hạn" });
    }

    res.status(401).json({
      message: "Xác thực thất bại",
      error: error.message,
    });
  }
};

const adminAuthMiddleware = (req, res, next) => {
  authMiddleware(req, res, () => {
    if (req.user?.role_id === 3) {
      // Giả sử role_id 2 là Admin
      next();
    } else {
      res
        .status(403)
        .json({ message: "Quyền truy cập bị từ chối. Yêu cầu quyền Admin." });
    }
  });
};

module.exports = {
  authMiddleware,
  adminAuthMiddleware,
};
