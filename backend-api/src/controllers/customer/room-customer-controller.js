const knex = require("../../db/knex");

// Lấy danh sách phòng cho khách hàng chọn
exports.getRoomCustomers = async (req, res) => {
  try {
    const rooms = await knex("Rooms")
      .select(
        "Rooms.*",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        "RoomTypes.capacity"
      )
      .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .where("Rooms.status", "Available");
    res.status(200).json(rooms);
  } catch (error) {
    console.error("Error fetching rooms:", error);
    res
      .status(500)
      .json({ message: "Error fetching rooms", error: error.message });
  }
};

// Xem chi tiết phòng
exports.getRoomDetails = async (req, res) => {
  const { room_id } = req.params;
  try {
    const room = await knex("Rooms")
      .select(
        "Rooms.*",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        "RoomTypes.capacity"
      )
      .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .where("Rooms.room_id", room_id)
      .first();
    if (room) {
      res.status(200).json(room);
    } else {
      res.status(404).json({ message: "Room not found" });
    }
  } catch (error) {
    console.error("Error fetching room details:", error);
    res
      .status(500)
      .json({ message: "Error fetching room details", error: error.message });
  }
};

exports.getRoomDetails = async (req, res) => {
  const { room_id } = req.params;
  try {
    const room = await knex("Rooms")
      .select(
        "Rooms.*",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        "RoomTypes.capacity"
      )
      .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .where("Rooms.room_id", room_id)
      .first();
    if (room) {
      res.status(200).json(room);
    } else {
      res.status(404).json({ message: "Room not found" });
    }
  } catch (error) {
    console.error("Error fetching room details:", error);
    res
      .status(500)
      .json({ message: "Error fetching room details", error: error.message });
  }
};
