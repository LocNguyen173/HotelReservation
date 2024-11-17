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

// Thêm method mới để lấy chi tiết loại phòng
exports.getRoomTypeDetail = async (req, res) => {
  const { id } = req.params;
  try {
    // Lấy thông tin cơ bản của loại phòng
    const roomType = await knex("RoomTypes")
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
      .where("RoomTypes.room_type_id", id)
      .groupBy("RoomTypes.room_type_id")
      .first();

    if (!roomType) {
      return res.status(404).json({ message: "Không tìm thấy loại phòng" });
    }

    // Kiểm tra phòng còn trống
    const availableRooms = await knex("Rooms")
      .where({
        room_type_id: id,
        status: 'Available'
      })
      .count('* as count')
      .first();

    // Lấy đánh giá của loại phòngss
    const reviews = await knex("Reviews")
      .select(
        "Reviews.*",
        "Users.full_name",
        "Users.avatar_url"
      )
      .join("Bookings", "Reviews.booking_id", "Bookings.booking_id")
      .join("Rooms", "Bookings.room_id", "Rooms.room_id")
      .join("Users", "Bookings.user_id", "Users.user_id")
      .where("Rooms.room_type_id", id)
      .orderBy("Reviews.review_date", "desc");

    // Format lại dữ liệu tiện nghi
    let groupedAmenities = {};
    if (roomType.amenities) {
      const amenitiesArray = roomType.amenities.split(',').map(amenity => {
        const [id, name, desc, category] = amenity.split(':');
        return {
          amenity_id: parseInt(id),
          amenity_name: name,
          description: desc,
          category: category || 'Khác'
        };
      });

      groupedAmenities = amenitiesArray.reduce((acc, amenity) => {
        if (!acc[amenity.category]) {
          acc[amenity.category] = [];
        }
        acc[amenity.category].push(amenity);
        return acc;
      }, {});
    }

    // Trả về dữ liệu đã format
    res.json({
      ...roomType,
      amenities: groupedAmenities,
      images: roomType.images ? roomType.images.split(',') : [],
      hasAvailableRooms: availableRooms.count > 0,
      availableRoomsCount: availableRooms.count,
      reviews: reviews
    });

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ 
      message: "Lỗi khi lấy thông tin chi tiết phòng", 
      error: error.message 
    });
  }
};

// Thêm method kiểm tra availability
exports.checkRoomTypeAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { check_in, check_out } = req.query;

    // Validate dates
    if (!check_in || !check_out) {
      return res.status(400).json({
        message: 'Vui lòng cung cấp ngày check-in và check-out'
      });
    }

    // Lấy tất cả phòng của loại phòng này
    const rooms = await knex('Rooms')
      .where({
        'room_type_id': id,
        'status': 'Available'
      });

    // Kiểm tra từng phòng xem có trống trong khoảng thời gian không
    const availableRooms = await Promise.all(
      rooms.map(async (room) => {
        const overlappingBookings = await knex('Bookings')
          .where('room_id', room.room_id)
          .where('booking_status', '!=', 'Cancelled')
          .where(function() {
            this.where(function() {
              // Check-in date falls between existing booking
              this.whereBetween('check_in_date', [check_in, check_out]);
            })
            .orWhere(function() {
              // Check-out date falls between existing booking
              this.whereBetween('check_out_date', [check_in, check_out]);
            })
            .orWhere(function() {
              // Existing booking spans the entire period
              this.where('check_in_date', '<=', check_in)
                .andWhere('check_out_date', '>=', check_out);
            });
          });

        return overlappingBookings.length === 0 ? room : null;
      })
    );

    // Lọc ra các phòng thực sự available
    const actuallyAvailableRooms = availableRooms.filter(room => room !== null);

    res.json({
      available: actuallyAvailableRooms.length > 0,
      available_count: actuallyAvailableRooms.length,
      // Thêm thông tin debug nếu cần
      debug: {
        total_rooms: rooms.length,
        available_rooms: actuallyAvailableRooms.map(r => r.room_number)
      }
    });

  } catch (error) {
    console.error('Error checking room availability:', error);
    res.status(500).json({
      message: 'Lỗi khi kiểm tra tình trạng phòng',
      error: error.message
    });
  }
};

// Thêm method mới để lấy thông tin user từ token
exports.getUserProfile = async (req, res) => {
  try {
    // Kiểm tra xem có token không
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized - No token provided"
      });
    }

    const userId = req.user.user_id;
    
    // Lấy thông tin user từ database
    const userProfile = await knex("Users")
      .select("user_id", "full_name", "phone_number", "email")
      .where("user_id", userId)
      .first();

    if (!userProfile) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(userProfile);

  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({
      message: "Error fetching user profile",
      error: error.message
    });
  }
};

exports.searchAvailableRooms = async (req, res) => {
  try {
    const { check_in_date, check_out_date, guests } = req.query;
    console.log('Search params:', { check_in_date, check_out_date, guests }); // Debug log

    if (!check_in_date || !check_out_date || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu thông tin tìm kiếm'
      });
    }

    const checkIn = new Date(check_in_date);
    const checkOut = new Date(check_out_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkIn < today) {
      return res.status(400).json({
        success: false,
        message: 'Ngày check-in không thể là ngày trong quá khứ'
      });
    }

    // Query tìm phòng trống 
    const availableRoomTypes = await knex('RoomTypes')
      .select(
        'RoomTypes.*',
        knex.raw('COUNT(DISTINCT Rooms.room_id) as available_rooms'),
        knex.raw('GROUP_CONCAT(DISTINCT RoomImages.image_url) as images')
      )
      .leftJoin('Rooms', 'RoomTypes.room_type_id', 'Rooms.room_type_id')
      .leftJoin('RoomImages', 'Rooms.room_id', 'RoomImages.room_id')
      .where('RoomTypes.capacity', '>=', guests)
      .whereNotExists(function() {
        this.select('*')
          .from('Bookings')
          .whereRaw('Bookings.room_id = Rooms.room_id')
          .where(function() {
            this.whereBetween('check_in_date', [check_in_date, check_out_date])
              .orWhereBetween('check_out_date', [check_in_date, check_out_date])
              .orWhere(function() {
                this.where('check_in_date', '<=', check_in_date)
                    .andWhere('check_out_date', '>=', check_out_date);
              });
          })
          .whereNot('booking_status', 'Cancelled');
      })
      .groupBy('RoomTypes.room_type_id')
      .having('available_rooms', '>', 0);

    // Format lại dữ liệu trả về
    const formattedRoomTypes = availableRoomTypes.map(roomType => ({
      ...roomType,
      images: roomType.images ? roomType.images.split(',') : [],
      hasAvailableRooms: true,
      availableRoomsCount: roomType.available_rooms
    }));

    res.json({
      success: true,
      data: formattedRoomTypes
    });

  } catch (error) {
    console.error('Search error:', error); // Debug log
    res.status(500).json({
      success: false,
      message: 'Đã có lỗi xảy ra khi tìm kiếm phòng',
      error: error.message
    });
  }
};
