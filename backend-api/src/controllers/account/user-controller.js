const db = require('../../db/knex');

// Lấy tất cả người dùng
exports.getAllUsers = async (req, res) => {
  try {
    const users = await db('users').select('*');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
};

// Tạo người dùng mới
exports.createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, phone_number, address, zip_code } = req.body;
    
    // Kiểm tra xem email hoặc số điện thoại đã tồn tại chưa
    const existingUser = await db('users')
      .where('email', email)
      .orWhere('phone_number', phone_number)
      .first();
    
    if (existingUser) {
      return res.status(400).json({ message: 'Email hoặc số điện thoại đã tồn tại' });
    }
    
    const newUser = await db('users').insert({
      first_name, last_name, email, phone_number, address, zip_code
    });
    res.status(201).json({ message: 'User created successfully', user_id: newUser[0] });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Error creating user', error: error.message });
  }
};
