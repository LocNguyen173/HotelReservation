const db = require('../db/knex');

// Lấy tất cả phòng
exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await db('rooms').select('*');
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching rooms' });
  }
};

// Tạo phòng mới
exports.createRoom = async (req, res) => {
  try {
    const { hid, room_number, room_type, price_per_night, capacity, availability } = req.body;
    const newRoom = await db('rooms').insert({
      hid, room_number, room_type, price_per_night, capacity, availability
    });
    res.status(201).json({ message: 'Room created successfully', room_id: newRoom[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error creating room' });
  }
};
