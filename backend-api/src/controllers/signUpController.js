const bcrypt = require('bcrypt');
const db = require('../db/knex');
const nodemailer = require('nodemailer');

// Hàm gửi email chứa mã 2FA
async function sendTwoFactorEmail(email, code) {
  try {
    let transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    let info = await transporter.sendMail({
      from: '"Your App" <noreply@yourapp.com>',
      to: email,
      subject: 'Account Verification',
      text: `Your verification code is: ${code}`,
      html: `<b>Your verification code is: ${code}</b>`,
    });

    console.log(`Sent verification email to ${email}`);
  } catch (error) {
    console.error(`Error sending email: ${error}`);
  }
}

// Hàm tạo mã 2FA mới
function generateTwoFactorCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Đăng ký tài khoản mới
exports.register = async (req, res) => {
  const { username, password, email } = req.body;
  const role = 'customer';

  try {
    // Kiểm tra tài khoản đã tồn tại
    const existingUser = await db('users').where({ email }).first();
    if (existingUser) {
      return res.status(400).json({ error: "Email is already registered" });
    }

    // Tạo mã 2FA
    const twoFactorCode = generateTwoFactorCode();
    const twoFactorExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 phút

    // Mã hóa mật khẩu
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Lưu người dùng vào database
    const [userId] = await db('users').insert({
      username,
      password_hash: passwordHash,
      email,
      role,
      is_verified: false,
      two_factor_code: twoFactorCode,
      two_factor_expires_at: twoFactorExpiresAt,
    });

    // Gửi mã xác thực qua email
    await sendTwoFactorEmail(email, twoFactorCode);

    res.status(200).json({ message: "Registration successful, verification code sent to your email" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Xác thực mã 2FA để kích hoạt tài khoản
exports.verify = async (req, res) => {
  const { email, two_factor_code } = req.body;

  try {
    const user = await db('users').where({ email }).first();

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Kiểm tra mã 2FA có hợp lệ không
    if (user.two_factor_code !== two_factor_code) {
      return res.status(400).json({ error: "Invalid verification code" });
    }

    // Kiểm tra thời hạn mã 2FA
    if (new Date() > user.two_factor_expires_at) {
      return res.status(400).json({ error: "Verification code expired" });
    }

    // Xác thực thành công, cập nhật trạng thái tài khoản
    await db('users')
      .where({ email })
      .update({
        is_verified: true,
        two_factor_code: null,
        two_factor_expires_at: null,
      });

    res.status(200).json({ message: "Account verified successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
