const db = require('../db/knex');

// Lấy danh sách tất cả khách sạn
exports.getAllHotels = async (req, res) => {
  try {
    const hotels = await db('Hotels').select('*');
    res.status(200).json(hotels);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hotels' });
  }
};

// Lấy chi tiết khách sạn theo ID
exports.getHotelById = async (req, res) => {
  try {
    const { id } = req.params;
    const hotel = await db('hotels').where({ hid: id }).first();
    if (hotel) {
      res.status(200).json(hotel);
    } else {
      res.status(404).json({ message: 'Hotel not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hotel' });
  }
};

// Tạo mới khách sạn
exports.createHotel = async (req, res) => {
  try {
    const { name, address, zip_code, phone_number, email, max_capacity, description } = req.body;
    const newHotel = await db('hotels').insert({
      name, address, zip_code, phone_number, email, max_capacity, description
    });
    res.status(201).json({ message: 'Hotel created successfully', hotel_id: newHotel[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error creating hotel' });
  }
};

// Xóa khách sạn
exports.deleteHotel = async (req, res) => {
  try {
    const { id } = req.params;
    await db('Hotels').where({ hid: id }).del();
    res.status(200).json({ message: 'Hotel deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting hotel' });
  }
};

exports.deleteAllHotels = async (req, res) => {
  try {
    await db('Hotels').del();
    res.status(200).json({ message: 'All hotels deleted successfully' });
  }catch (error){
    res.status(500).json({ message: 'Error deleting all hotels' });
  }
};