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

// Thêm method để lấy danh sách loại phòng
exports.getRoomTypes = async (req, res) => {
  try {
    const roomTypes = await knex("RoomTypes")
      .select(
        "RoomTypes.*",
        knex.raw("GROUP_CONCAT(DISTINCT Amenities.amenity_name) as amenities"),
        knex.raw("GROUP_CONCAT(DISTINCT RoomImages.image_url) as images")
      )
      .leftJoin("RoomTypeAmenities", "RoomTypes.room_type_id", "RoomTypeAmenities.room_type_id")
      .leftJoin("Amenities", "RoomTypeAmenities.amenity_id", "Amenities.amenity_id")
      .leftJoin("Rooms", "RoomTypes.room_type_id", "Rooms.room_type_id")
      .leftJoin("RoomImages", "Rooms.room_id", "RoomImages.room_id")
      .groupBy("RoomTypes.room_type_id")
      .orderBy("RoomTypes.base_price", "asc");

    // Format lại dữ liệu
    const formattedRoomTypes = roomTypes.map(type => ({
      ...type,
      amenities: type.amenities ? type.amenities.split(',') : [],
      images: type.images ? [...new Set(type.images.split(','))] : [],
      base_price: parseFloat(type.base_price)
    }));

    res.status(200).json(formattedRoomTypes);
  } catch (error) {
    console.error("Error fetching room types:", error);
    res.status(500).json({ 
      message: "Error fetching room types", 
      error: error.message 
    });
  }
};

// Lấy tất cả phòng theo loại phòng
exports.getRoomsByTypes = async (req, res) => {
  try {
    const roomsByType = await knex("RoomTypes")
      .select(
        "RoomTypes.*",
        knex.raw(`
          GROUP_CONCAT(
            DISTINCT CONCAT(
              Amenities.amenity_id, ':',
              Amenities.amenity_name, ':',
              COALESCE(Amenities.description, ''), ':',
              Amenities.category
            )
          ) as amenities
        `),
        knex.raw("GROUP_CONCAT(DISTINCT RoomImages.image_url) as images")
      )
      .leftJoin("RoomTypeAmenities", "RoomTypes.room_type_id", "RoomTypeAmenities.room_type_id")
      .leftJoin("Amenities", "RoomTypeAmenities.amenity_id", "Amenities.amenity_id")
      .leftJoin("Rooms", "RoomTypes.room_type_id", "Rooms.room_type_id")
      .leftJoin("RoomImages", "Rooms.room_id", "RoomImages.room_id")
      .groupBy("RoomTypes.room_type_id");

    const formattedRoomTypes = await Promise.all(roomsByType.map(async (type) => {
      const hasAvailableRooms = await knex("Rooms")
        .where({
          room_type_id: type.room_type_id,
          status: 'Available'
        })
        .first();

      // Parse amenities
      let groupedAmenities = {};
      if (type.amenities) {
        const amenitiesArray = type.amenities.split(',').map(amenity => {
          const [id, name, desc, category] = amenity.split(':');
          return {
            amenity_id: parseInt(id),
            amenity_name: name,
            description: desc,
            category: category || 'Khác'
          };
        });

        // Group by category
        groupedAmenities = amenitiesArray.reduce((acc, amenity) => {
          if (!acc[amenity.category]) {
            acc[amenity.category] = [];
          }
          acc[amenity.category].push(amenity);
          return acc;
        }, {});
      }

      return {
        ...type,
        amenities: groupedAmenities,
        images: type.images ? type.images.split(',') : [],
        hasAvailableRooms: !!hasAvailableRooms
      };
    }));

    res.json(formattedRoomTypes);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Error fetching rooms", error: error.message });
  }
};
