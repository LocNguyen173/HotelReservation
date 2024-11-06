const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');

router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
  passport.authenticate('google', { session: false }),
  (req, res) => {
    const token = jwt.sign(
      {
        user_id: req.user.user_id,
        role_id: req.user.role_id,
        email: req.user.email
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Redirect về frontend với token
    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
  }
);

module.exports = router;