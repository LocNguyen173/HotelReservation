const db = require('../db/knex');

// Lấy tất cả khách hàng
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await db('Customers').select('*');
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching customers' });
  }
};

// Tạo khách hàng mới
exports.createCustomer = async (req, res) => {
  try {
    const { first_name, last_name, email, phone_number, address, zip_code } = req.body;
    const newCustomer = await db('Customers').insert({
      first_name, last_name, email, phone_number, address, zip_code
    });
    res.status(201).json({ message: 'Customer created successfully', customer_id: newCustomer[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error creating customer' });
  }
};
