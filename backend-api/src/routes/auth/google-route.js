const express = require("express");
const router = express.Router();
const passport = require("passport");
const jwt = require("jsonwebtoken");

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    try {
      if (!req.user) {
        throw new Error("Không có thông tin người dùng");
      }

      const token = jwt.sign(
        {
          user_id: req.user.user_id,
          role_id: req.user.role_id,
          email: req.user.email,
          full_name: req.user.full_name,
          avatar_url: req.user.avatar_url,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
          algorithm: "HS256",
        }
      );

      // Trả về HTML với script để gửi message về window chính
      res.send(`
        <html>
          <body>
            <script>
              window.opener.postMessage(
                { 
                  type: 'google-auth-success',
                  token: '${token}'
                }, 
                '${process.env.FRONTEND_URL}'
              );
              window.close();
            </script>
          </body>
        </html>
      `);
    } catch (error) {
      console.error("Error in Google callback:", error);
      res.send(`
        <script>
          window.opener.postMessage(
            { 
              type: 'google-auth-error',
              error: 'Đăng nhập thất bại'
            }, 
            '${process.env.FRONTEND_URL}'
          );
          window.close();
        </script>
      `);
    }
  }
);

// Thêm route logout
router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      // Xử lý lỗi nếu có
      console.error("Logout error:", err);
      return res.status(500).json({ message: "Lỗi khi đăng xuất" });
    }
    // Đăng xuất thành công
    res.clearCookie("connect.sid"); // Xóa cookie session
    res.status(200).json({ message: "Đăng xuất thành công" });
  });
});

module.exports = router;
