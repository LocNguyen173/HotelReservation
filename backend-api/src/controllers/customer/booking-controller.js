const db = require("../../db/knex");

// Lấy tất cả đặt phòng của một khách hàng cụ thể
exports.getCustomerBookings = async (req, res) => {
  const userId = req.user.user_id; // Đã được xác thực qua middleware
  const {
    page = 1,
    limit = 10,
    sort = "check_in_date",
    order = "desc",
  } = req.query;
  try {
    const bookings = await db("Bookings")
      .where("user_id", userId)
      .orderBy(sort, order)
      .limit(limit)
      .offset((page - 1) * limit)
      .select("*");

    const total = await db("Bookings")
      .where("user_id", userId)
      .count("* as count")
      .first();

    res.status(200).json({
      bookings,
      currentPage: parseInt(page),
      totalPages: Math.ceil(total.count / limit),
      totalBookings: total.count,
    });
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đặt phòng:", error);
    res
      .status(500)
      .json({
        message: "Lỗi khi lấy danh sách đặt phòng",
        error: error.message,
      });
  }
};

// Tạo đặt phòng mới
exports.createBooking = async (req, res) => {
  const { 
    room_type_id, 
    check_in_date, 
    check_out_date, 
    number_of_guests,
    services // Array of {service_id, quantity}
  } = req.body;
  const user_id = req.user.user_id;

  try {
    // Kiểm tra loại phòng và tìm phòng trống
    const roomType = await db("RoomTypes")
      .where("room_type_id", room_type_id)
      .first();

    if (!roomType) {
      return res.status(404).json({ message: "Không tìm thấy loại phòng" });
    }

    // Kiểm tra số lượng khách
    if (number_of_guests > roomType.capacity) {
      return res.status(400).json({ 
        message: "Số lượng khách vượt quá sức chứa của phòng" 
      });
    }

    // Tìm phòng trống thuộc loại phòng này
    const availableRoom = await db("Rooms")
      .where({
        room_type_id: room_type_id,
        status: 'Available'
      })
      .first();

    if (!availableRoom) {
      return res.status(400).json({ message: "Không còn phòng trống thuộc loại phòng này" });
    }

    // Kiểm tra phòng có được đặt trong thời gian này không
    const isRoomAvailable = await checkRoomAvailability(
      availableRoom.room_id,
      check_in_date, 
      check_out_date
    );

    if (!isRoomAvailable) {
      return res.status(400).json({ 
        message: "Phòng không có sẵn trong khoảng thời gian này" 
      });
    }

    // Tính tổng tiền phòng
    const nights = Math.ceil(
      (new Date(check_out_date) - new Date(check_in_date)) / (1000 * 60 * 60 * 24)
    );
    let total_price = nights * roomType.base_price;

    // Tính tổng tiền dịch vụ và lưu chi tiết dịch vụ
    let serviceDetails = [];
    if (services && services.length > 0) {
      const serviceIds = services.map(s => s.service_id);
      const serviceData = await db("Services")
        .whereIn("service_id", serviceIds);
      
      for (const service of services) {
        const serviceInfo = serviceData.find(s => s.service_id === service.service_id);
        if (serviceInfo) {
          const serviceTotal = serviceInfo.price * service.quantity;
          total_price += serviceTotal;
          serviceDetails.push({
            service_id: service.service_id,
            quantity: service.quantity,
            price: serviceInfo.price,
            total: serviceTotal
          });
        }
      }
    }

    // Tạo booking trong transaction
    const trx = await db.transaction();
    try {
      // Tạo booking
      const [bookingId] = await trx("Bookings").insert({
        user_id,
        room_id: availableRoom.room_id,
        check_in_date,
        check_out_date,
        total_price,
        booking_status: "Pending",
        number_of_guests,
        created_at: new Date()
      });

      // Thêm các dịch vụ đã đặt
      if (serviceDetails.length > 0) {
        await trx("BookingServices").insert(
          serviceDetails.map(service => ({
            booking_id: bookingId,
            service_id: service.service_id,
            quantity: service.quantity,
            price: service.price
          }))
        );
      }

      // Cập nhật trạng thái phòng
      await trx("Rooms")
        .where("room_id", availableRoom.room_id)
        .update({ status: "Occupied" });

      await trx.commit();

      // Trả về thông tin chi tiết
      res.status(201).json({
        message: "Đặt phòng thành công",
        booking_id: bookingId,
        room_number: availableRoom.room_number,
        check_in_date,
        check_out_date,
        number_of_guests,
        price_details: {
          room_price: nights * roomType.base_price,
          services: serviceDetails,
          total_price
        }
      });

    } catch (error) {
      await trx.rollback();
      throw error;
    }

  } catch (error) {
    console.error("Lỗi khi tạo đặt phòng:", error);
    res.status(500).json({ 
      message: "Lỗi khi tạo đặt phòng", 
      error: error.message 
    });
  }
};

// Hủy đặt phòng
exports.cancelBooking = async (req, res) => {
  const { booking_id } = req.params;
  const user_id = req.user.user_id;

  try {
    const booking = await db("Bookings").where({ booking_id, user_id }).first();

    if (!booking) {
      return res.status(404).json({ message: "Không tìm thấy đặt phòng" });
    }

    if (booking.booking_status === "Cancelled") {
      return res
        .status(400)
        .json({ message: "Đặt phòng này đã được hủy trước đó" });
    }

    if (booking.booking_status === "Completed") {
      return res
        .status(400)
        .json({ message: "Không thể hủy đặt phòng đã hoàn thành" });
    }

    console.log("Booking:", booking);
    const canCancel = await checkCancellationPolicy(booking);
    if (!canCancel) {
      return res
        .status(400)
        .json({ message: "Đã quá thời hạn cho phép hủy đặt phòng" });
    }

    await db("Bookings")
      .where({ booking_id })
      .update({ booking_status: "Cancelled" });

    res.status(200).json({ message: "Đặt phòng đã được hủy thành công" });
  } catch (error) {
    console.error("Lỗi khi hủy đặt phòng:", error);
    res
      .status(500)
      .json({ message: "Lỗi khi hủy đặt phòng", error: error.message });
  }
};

// Lấy chi tiết một đặt phòng cụ thể
exports.getBookingDetails = async (req, res) => {
  const { booking_id } = req.params;
  const user_id = req.user.user_id;

  try {
    // Lấy thông tin booking và phòng
    const booking = await db("Bookings")
      .join("Rooms", "Bookings.room_id", "Rooms.room_id")
      .join("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .where({ 
        "Bookings.booking_id": booking_id, 
        "Bookings.user_id": user_id 
      })
      .select(
        "Bookings.*",
        "Rooms.room_number",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        "RoomTypes.capacity"
      )
      .first();

    if (!booking) {
      return res.status(404).json({ message: "Không tìm thấy đặt phòng" });
    }

    // Lấy thông tin dịch vụ đã đặt
    const services = await db("BookingServices")
      .join("Services", "BookingServices.service_id", "Services.service_id")
      .where("booking_id", booking_id)
      .select(
        "Services.service_name",
        "BookingServices.quantity",
        "BookingServices.price",
        db.raw("BookingServices.quantity * BookingServices.price as total")
      );

    // Lấy hình ảnh của phòng
    const images = await db("RoomImages")
      .where("room_id", booking.room_id)
      .select("image_url");

    res.status(200).json({
      ...booking,
      services,
      room_images: images.map(img => img.image_url)
    });

  } catch (error) {
    console.error("Lỗi khi lấy chi tiết đặt phòng:", error);
    res.status(500).json({
      message: "Lỗi khi lấy chi tiết đặt phòng",
      error: error.message
    });
  }
};
// Hàm phụ trợ để kiểm tra tính khả dụng của phòng
async function checkRoomAvailability(room_id, check_in_date, check_out_date) {
  const overlappingBookings = await db("Bookings")
    .where("room_id", room_id)
    .where(function () {
      this.where(function () {
        this.where("check_in_date", ">=", check_in_date).andWhere(
          "check_in_date",
          "<",
          check_out_date
        );
      })
        .orWhere(function () {
          this.where("check_out_date", ">", check_in_date).andWhere(
            "check_out_date",
            "<=",
            check_out_date
          );
        })
        .orWhere(function () {
          this.where("check_in_date", "<=", check_in_date).andWhere(
            "check_out_date",
            ">=",
            check_out_date
          );
        });
    })
    .whereNot("booking_status", "Cancelled")
    .count("* as count")
    .first();

  return overlappingBookings.count === 0;
}

// Hàm phụ trợ để kiểm tra chính sách hủy phòng
async function checkCancellationPolicy(booking) {
  const vietnamTimeZone = "Asia/Ho_Chi_Minh";
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: vietnamTimeZone })
  );
  const bookingCreatedAt = new Date(booking.created_at);
  const checkInDate = new Date(booking.check_in_date);

  console.log(
    "Now (Vietnam time):",
    now.toLocaleString("en-US", { timeZone: vietnamTimeZone })
  );
  console.log(
    "Booking created at:",
    bookingCreatedAt.toLocaleString("en-US", { timeZone: vietnamTimeZone })
  );
  console.log(
    "Check-in date:",
    checkInDate.toLocaleString("en-US", { timeZone: vietnamTimeZone })
  );

  // Cho phép hủy trong vòng 1 giờ sau khi đặt phòng
  const hoursSinceBooking = (now - bookingCreatedAt) / (1000 * 60 * 60);
  console.log("Hours since booking:", hoursSinceBooking);
  if (hoursSinceBooking <= 1) {
    return true;
  }

  // Hoặc cho phép hủy nếu còn hơn 24 giờ đến ngày check-in và ngày check-in chưa qua
  const hoursUntilCheckIn = (checkInDate - now) / (1000 * 60 * 60);
  console.log("Hours until check-in:", hoursUntilCheckIn);
  return hoursUntilCheckIn > 24 && hoursUntilCheckIn > 0;
}
