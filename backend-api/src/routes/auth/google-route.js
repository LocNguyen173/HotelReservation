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
      console.log("User data from Google:", req.user);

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

      const redirectUrl = `${process.env.FRONTEND_URL}/auth/callback?token=${token}`;
      console.log("Redirecting to:", redirectUrl);
      res.redirect(redirectUrl);
    } catch (error) {
      console.error("Error in Google callback:", error);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
    }
  }
);

module.exports = router;
