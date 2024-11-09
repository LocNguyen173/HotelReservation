const db = require("../../db/knex");
const {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} = require("firebase/storage");
const { app } = require("../../config/firebaseConfig");

// Khởi tạo Firebase Storage
const storage = getStorage(app);

// Hàm để tải ảnh lên Firebase Storage
async function uploadImageToFirebase(file) {
  const filename = `${Date.now()}_${file.originalname}`;
  const storageRef = ref(storage, `room_images/${filename}`);
  await uploadBytes(storageRef, file.buffer);
  return getDownloadURL(storageRef);
}

// Lấy tất cả các phòng
exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await db("Rooms")
      .select(
        "Rooms.*",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        "RoomTypes.capacity",
        db.raw("GROUP_CONCAT(DISTINCT RoomImages.image_url) as room_images")
      )
      .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .leftJoin("RoomImages", "Rooms.room_id", "RoomImages.room_id")
      .groupBy("Rooms.room_id");

    // Format lại dữ liệu để x lý ảnh
    const formattedRooms = rooms.map(room => ({
      ...room,
      room_images: room.room_images ? room.room_images.split(',') : []
    }));

    res.status(200).json(formattedRooms);
  } catch (error) {
    console.error("Lỗi lấy phòng:", error);
    res
      .status(500)
      .json({ message: "Error fetching rooms", error: error.message });
  }
};
//Them phong moi
exports.createRoom = async (req, res) => {
  console.log("Request body:", req.body);
  console.log("Request files:", req.files);

  const { room_number, room_type_id, status } = req.body;
  const images = req.files;

  if (!room_number) {
    return res.status(400).json({ message: "Room number is required" });
  }

  try {
    const result = await db.transaction(async (trx) => {
      // Kiểm tra phòng đã tồn tại chưa
      const existingRoom = await trx("Rooms")
        .where({ room_number: room_number.toString() })
        .first();

      if (existingRoom) {
        throw new Error("Room already exists");
      }

      // Thêm phòng mới
      const [newRoomId] = await trx("Rooms").insert({
        room_number: room_number.toString(),
        room_type_id,
        status,
      });

      // Tải ảnh lên Firebase và lưu URL vào cơ sở dữ liệu
      let roomImages = [];
      if (images && images.length > 0) {
        try {
          const imageUrls = await Promise.all(
            images.map(async (image) => {
              const imageUrl = await uploadImageToFirebase(image);
              return {
                room_id: newRoomId, // Đảm bảo room_id đúng cho mỗi ảnh
                image_url: imageUrl,
              };
            })
          );
          
          // Lưu tất cả các ảnh vào database
          await trx("RoomImages").insert(imageUrls);
          roomImages = imageUrls;
        } catch (uploadError) {
          // Nếu có lỗi khi upload ảnh, rollback transaction
          throw new Error(`Error uploading images: ${uploadError.message}`);
        }
      }

      // Lấy thông tin đầy đủ của phòng mới tạo
      const newRoom = await trx("Rooms")
        .select(
          "Rooms.*",
          "RoomTypes.type_name",
          "RoomTypes.base_price",
          "RoomTypes.capacity"
        )
        .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
        .where("Rooms.room_id", newRoomId)
        .first();

      // Thêm URLs của ảnh vào response
      newRoom.images = roomImages.map((img) => img.image_url);

      return {
        message: "Room created successfully",
        room: newRoom,
      };
    });

    res.status(201).json(result);
  } catch (error) {
    console.error("Error creating room:", error);
    res.status(error.message === "Room already exists" ? 400 : 500)
      .json({ message: error.message });
  }
};

//Lấy phòng theo id
exports.getRoomById = async (req, res) => {
  try {
    // Debug để xem toàn bộ request
    console.log('Request params:', req.params);
    console.log('Request URL:', req.url);
    
    const roomId = parseInt(req.params.room_id);
    console.log('Parsed room ID:', roomId);

    if (!roomId || isNaN(roomId)) {
      return res.status(400).json({ message: "Invalid Room ID" });
    }

    // Truy vấn thông tin phòng
    const room = await db('Rooms')
      .select([
        'Rooms.room_id',
        'Rooms.room_number',
        'Rooms.room_type_id',
        'Rooms.status',
        'RoomTypes.type_name',
        'RoomTypes.base_price',
        'RoomTypes.capacity'
      ])
      .leftJoin('RoomTypes', 'Rooms.room_type_id', 'RoomTypes.room_type_id')
      .where('Rooms.room_id', roomId)
      .first();

    console.log('Found room:', room);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    // Lấy ảnh của phòng
    const images = await db('RoomImages')
      .select('image_url')
      .where('room_id', roomId);

    // Lấy amenities của phòng thông qua room_type_id
    const amenities = await db('RoomTypeAmenities')
      .select([
        'Amenities.amenity_id',
        'Amenities.amenity_name',
        'Amenities.description',
        'Amenities.category'
      ])
      .join('Amenities', 'RoomTypeAmenities.amenity_id', 'Amenities.amenity_id')
      .where('RoomTypeAmenities.room_type_id', room.room_type_id);

    // Kết hợp dữ liệu
    const result = {
      ...room,
      room_images: images.map(img => img.image_url),
      amenities: amenities
    };

    res.json(result);
  } catch (error) {
    console.error("Error fetching room:", error);
    res.status(500).json({ 
      message: "Error fetching room details", 
      error: error.message 
    });
  }
};
//Cập nhật phòng
exports.updateRoom = async (req, res) => {
  try {
    const { room_id } = req.params;
    
    // Log toàn bộ request để debug
    console.log('Request body:', req.body);
    console.log('Request files:', req.files);
    console.log('Request params:', req.params);

    const { room_number, room_type_id, status } = req.body;
    const images = req.files;

    // Kiểm tra dữ liệu đầu vào
    if (!room_number || !room_type_id || !status) {
      return res.status(400).json({ 
        message: "Missing required fields",
        received: req.body
      });
    }

    const result = await db.transaction(async (trx) => {
      // Kiểm tra phòng tồn tại
      const existingRoom = await trx("Rooms")
        .where("room_id", room_id)
        .first();

      if (!existingRoom) {
        throw new Error("Room not found");
      }

      // Cập nhật thông tin phòng
      await trx("Rooms")
        .where("room_id", room_id)
        .update({
          room_number: room_number.toString(),
          room_type_id: parseInt(room_type_id),
          status: status.toString()
        });

      // Xử lý ảnh nếu có
      if (images && images.length > 0) {
        const imageUrls = await Promise.all(
          images.map(image => uploadImageToFirebase(image))
        );

        // Xóa ảnh cũ
        await trx("RoomImages")
          .where("room_id", room_id)
          .del();

        // Thêm ảnh mới
        await trx("RoomImages").insert(
          imageUrls.map(url => ({
            room_id: parseInt(room_id),
            image_url: url
          }))
        );
      }

      // Lấy thông tin cập nhật
      const updatedRoom = await trx("Rooms")
        .select(
          "Rooms.*",
          "RoomTypes.type_name",
          "RoomTypes.base_price",
          "RoomTypes.capacity"
        )
        .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
        .where("Rooms.room_id", room_id)
        .first();

      const roomImages = await trx("RoomImages")
        .select("image_url")
        .where("room_id", room_id);

      return {
        message: "Room updated successfully",
        room: {
          ...updatedRoom,
          room_images: roomImages.map(img => img.image_url)
        }
      };
    });

    res.status(200).json(result);
  } catch (error) {
    console.error("Error updating room:", error);
    res.status(error.message === "Room not found" ? 404 : 500)
      .json({ message: error.message });
  }
};
//Xóa phòng
exports.deleteRoom = async (req, res) => {
  const { room_id } = req.params;
  try {
    const deletedCount = await db("Rooms").where("room_id", room_id).del();
    if (deletedCount === 0) {
      return res.status(404).json({ message: "Room not found" });
    }
    res.status(200).json({ message: "Room deleted successfully" });
  } catch (error) {
    console.error("Error deleting room:", error);
    res
      .status(500)
      .json({ message: "Error deleting room", error: error.message });
  }
};
//Tìm kiếm phòng
exports.searchRooms = async (req, res) => {
  const { room_number, room_type_id, status, min_price, max_price, capacity } =
    req.query;
  try {
    let query = db("Rooms")
      .select(
        "Rooms.*",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        "RoomTypes.capacity"
      )
      .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id");

    if (room_number)
      query = query.where("Rooms.room_number", "like", `%${room_number}%`);
    if (room_type_id) query = query.where("Rooms.room_type_id", room_type_id);
    if (status) query = query.where("Rooms.status", status);
    if (min_price) query = query.where("RoomTypes.base_price", ">=", min_price);
    if (max_price) query = query.where("RoomTypes.base_price", "<=", max_price);
    if (capacity) query = query.where("RoomTypes.capacity", ">=", capacity);

    const rooms = await query;
    res.status(200).json(rooms);
  } catch (error) {
    console.error("Error searching rooms:", error);
    res
      .status(500)
      .json({ message: "Error searching rooms", error: error.message });
  }
};

//Lấy loại phòng
exports.getRoomTypes = async (req, res) => {
  try {
    const roomTypes = await db("RoomTypes").select("*");
    res.status(200).json(roomTypes);
  } catch (error) {
    console.error("Error fetching room types:", error);
    res
      .status(500)
      .json({ message: "Error fetching room types", error: error.message });
  }
};

//Lấy tiện nghi
exports.getAmenities = async (req, res) => {
  try {
    const amenities = await db("Amenities").select("*");
    res.status(200).json(amenities);
  } catch (error) {
    console.error("Error fetching amenities:", error);
    res
      .status(500)
      .json({ message: "Error fetching amenities", error: error.message });
  }
};


//Thêm log bảo trì
exports.addMaintenanceLog = async (req, res) => {
  const { room_id } = req.params;
  const { description } = req.body;
  try {
    const [logId] = await db("MaintenanceLogs").insert({
      room_id,
      description,
      maintenance_date: new Date(),
    });
    res
      .status(201)
      .json({ message: "Maintenance log added successfully", log_id: logId });
  } catch (error) {
    console.error("Error adding maintenance log:", error);
    res
      .status(500)
      .json({ message: "Error adding maintenance log", error: error.message });
  }
};

exports.getMaintenanceLogs = async (req, res) => {
  const { room_id } = req.params;
  try {
    const logs = await db("MaintenanceLogs")
      .where("room_id", room_id)
      .orderBy("maintenance_date", "desc");
    res.status(200).json(logs);
  } catch (error) {
    console.error("Error fetching maintenance logs:", error);
    res
      .status(500)
      .json({
        message: "Error fetching maintenance logs",
        error: error.message,
      });
  }
};
//Kiểm tra tình trạng sẵn có của phòng
exports.checkRoomAvailability = async (req, res) => {
  const { start_date, end_date, room_type_id } = req.query;
  try {
    // Implement logic to check room availability
    // This is a simplified example and may need to be adjusted based on your booking logic
    const availableRooms = await db("Rooms")
      .leftJoin("Bookings", function () {
        this.on("Rooms.room_id", "=", "Bookings.room_id").andOn(function () {
          this.on(
            db.raw(
              "? BETWEEN Bookings.check_in_date AND Bookings.check_out_date",
              [start_date]
            )
          )
            .orOn(
              db.raw(
                "? BETWEEN Bookings.check_in_date AND Bookings.check_out_date",
                [end_date]
              )
            )
            .orOn(function () {
              this.on("Bookings.check_in_date", ">=", start_date).andOn(
                "Bookings.check_out_date",
                "<=",
                end_date
              );
            });
        });
      })
      .where("Rooms.room_type_id", room_type_id)
      .whereNull("Bookings.booking_id")
      .select("Rooms.*");

    res.status(200).json(availableRooms);
  } catch (error) {
    console.error("Error checking room availability:", error);
    res
      .status(500)
      .json({
        message: "Error checking room availability",
        error: error.message,
      });
  }
};

// Lấy phòng theo loại phòng
exports.getRoomsByType = async (req, res) => {
  try {
    // Lấy tất cả loại phòng và phòng tương ứng
    const roomsByType = await db("RoomTypes")
      .select(
        "RoomTypes.*",
        db.raw("COUNT(DISTINCT Rooms.room_id) as room_count"),
        db.raw("GROUP_CONCAT(DISTINCT Amenities.amenity_name) as amenities"),
        db.raw("GROUP_CONCAT(DISTINCT RoomImages.image_url) as images")
      )
      .leftJoin("Rooms", "RoomTypes.room_type_id", "Rooms.room_type_id")
      .leftJoin("RoomTypeAmenities", "RoomTypes.room_type_id", "RoomTypeAmenities.room_type_id")
      .leftJoin("Amenities", "RoomTypeAmenities.amenity_id", "Amenities.amenity_id")
      .leftJoin("RoomImages", "Rooms.room_id", "RoomImages.room_id")
      .groupBy("RoomTypes.room_type_id");

    // Format lại dữ liệu
    const formattedRooms = roomsByType.map(type => ({
      ...type,
      amenities: type.amenities ? type.amenities.split(',') : [],
      images: type.images ? [...new Set(type.images.split(','))] : [],
      base_price: parseFloat(type.base_price)
    }));

    res.status(200).json(formattedRooms);
  } catch (error) {
    console.error("Error fetching rooms by type:", error);
    res.status(500).json({ 
      message: "Error fetching rooms by type", 
      error: error.message 
    });
  }
};
