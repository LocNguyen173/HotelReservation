const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const db = require("../db/knex");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Kiểm tra user có tồn tại bằng google_id
        let user = await db("Users")
          .where("google_id", profile.id)
          .orWhere("email", profile.emails[0].value)
          .first();

        if (!user) {
          // Tạo user mới
          const [newUserId] = await db("Users").insert({
            google_id: profile.id,
            email: profile.emails[0].value,
            full_name:
              profile.displayName || profile.emails[0].value.split("@")[0],
            avatar_url: profile.photos[0].value,
            role_id: 1, // Customer role
            is_active: true,
            phone_number: `GOOGLE_${profile.id}`, // Tạo số điện thoại tạm thời
          });

          user = await db("Users").where("user_id", newUserId).first();
        } else if (!user.google_id || !user.full_name) {
          // Cập nhật google_id và full_name nếu chưa có
          await db("Users")
            .where("user_id", user.user_id)
            .update({
              google_id: profile.id,
              avatar_url: profile.photos[0].value,
              full_name:
                profile.displayName ||
                user.full_name ||
                profile.emails[0].value.split("@")[0],
            });

          user = await db("Users").where("user_id", user.user_id).first();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

module.exports = passport;
