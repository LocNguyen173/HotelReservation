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
  const trx = await db.transaction();
  
  try {
    const { 
      room_type_id, 
      check_in_date, 
      check_out_date,
      number_of_guests,
      guest_info,
      services = [] 
    } = req.body;

    // Validate dữ liệu đầu vào
    if (!room_type_id || !check_in_date || !check_out_date || !number_of_guests) {
      return res.status(400).json({
        message: "Thiếu thông tin đặt phòng"
      });
    }

    // Validate thông tin khách không đăng nhập
    if (!req.user && (!guest_info?.full_name || !guest_info?.phone_number)) {
      return res.status(400).json({
        message: "Vui lòng cung cấp họ tên và số điện thoại"
      });
    }

    // Tìm phòng trống
    const availableRoom = await trx('Rooms')
      .where({
        'room_type_id': room_type_id,
        'status': 'Available'
      })
      .whereNotExists(function() {
        this.select('*')
          .from('Bookings')
          .whereRaw('Bookings.room_id = Rooms.room_id')
          .where(function() {
            this.whereBetween('check_in_date', [check_in_date, check_out_date])
              .orWhereBetween('check_out_date', [check_in_date, check_out_date]);
          })
          .whereNot('booking_status', 'Cancelled');
      })
      .first();

    if (!availableRoom) {
      throw new Error('Không có phòng trống cho thời gian này');
    }

    // Lọc bỏ service có id = 0 và chuyển đổi sang số
    const validServices = services.filter(service => service.service_id > 0)
                                .map(service => ({
                                  ...service,
                                  service_id: Number(service.service_id)
                                }));

    // Tính tổng tiền dịch vụ
    let totalServicePrice = 0;
    let serviceDetails = [];
    
    if (validServices.length > 0) {
      serviceDetails = await trx('Services')
        .whereIn('service_id', validServices.map(s => s.service_id))
        .select('service_id', 'price');
      
      totalServicePrice = validServices.reduce((total, service) => {
        const serviceDetail = serviceDetails.find(s => s.service_id === service.service_id);
        return total + (serviceDetail?.price || 0) * service.quantity;
      }, 0);
    }

    // Tính tổng tiền phòng
    const roomType = await trx('RoomTypes')
      .where('room_type_id', room_type_id)
      .select('base_price')
      .first();

    const numberOfNights = Math.ceil(
      (new Date(check_out_date) - new Date(check_in_date)) / (1000 * 60 * 60 * 24)
    );

    const totalRoomPrice = roomType.base_price * numberOfNights;
    const totalPrice = totalRoomPrice + totalServicePrice;

    // Tạo booking record với tổng tiền mới
    const [bookingId] = await trx('Bookings').insert({
      room_id: availableRoom.room_id,
      user_id: req.user?.user_id || null,
      check_in_date,
      check_out_date,
      total_price: totalPrice, // Tổng tiền bao gồm cả dịch vụ
      number_of_guests,
      booking_status: 'Pending',
      created_at: new Date()
    });

    // Lưu các dịch vụ đã chọn
    if (validServices.length > 0) {
      const bookingServices = validServices.map(service => ({
        booking_id: bookingId,
        service_id: service.service_id,
        quantity: service.quantity
      }));
      
      await trx('BookingServices').insert(bookingServices);
    }

    await trx.commit();

    res.status(201).json({
      message: 'Đặt phòng thành công',
      booking_id: bookingId,
      room_number: availableRoom.room_number,
      total_price: totalPrice,
      service_price: totalServicePrice,
      room_price: totalRoomPrice
    });

  } catch (error) {
    await trx.rollback();
    console.error('Lỗi khi tạo đặt phòng:', error);
    res.status(500).json({
      message: error.message || 'Có lỗi xảy ra khi đặt phòng'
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
  try {
    const { booking_id } = req.params;

    const booking = await db('Bookings')
      .leftJoin('Users', 'Bookings.user_id', 'Users.user_id')
      .leftJoin('GuestInfo', 'Bookings.booking_id', 'GuestInfo.booking_id')
      .leftJoin('Rooms', 'Bookings.room_id', 'Rooms.room_id')
      .leftJoin('RoomTypes', 'Rooms.room_type_id', 'RoomTypes.room_type_id')
      .where('Bookings.booking_id', booking_id)
      .select(
        'Bookings.*',
        'Rooms.room_number',
        'RoomTypes.type_name',
        'RoomTypes.base_price',
        db.raw(`
          COALESCE(Users.full_name, GuestInfo.full_name) as customer_name,
          COALESCE(Users.phone_number, GuestInfo.phone_number) as customer_phone,
          COALESCE(Users.email, GuestInfo.email) as customer_email
        `)
      )
      .first();

    if (!booking) {
      return res.status(404).json({
        message: 'Không tìm thấy thông tin đặt phòng'
      });
    }

    // Lấy thông tin dịch vụ đã đặt
    const services = await db('BookingServices')
      .join('Services', 'BookingServices.service_id', 'Services.service_id')
      .where('booking_id', booking_id)
      .select(
        'Services.service_name',
        'Services.price as unit_price',
        'BookingServices.quantity',
        db.raw('BookingServices.quantity * Services.price as total_price')
      );

    // Tính tổng tiền dịch vụ
    const totalServicePrice = services.reduce((total, service) => 
      total + service.total_price, 0
    );

    res.json({
      ...booking,
      services,
      price_breakdown: {
        room_price: booking.base_price * Math.ceil(
          (new Date(booking.check_out_date) - new Date(booking.check_in_date)) / 
          (1000 * 60 * 60 * 24)
        ),
        service_price: totalServicePrice,
        total_price: booking.total_price
      }
    });

  } catch (error) {
    console.error('Lỗi khi lấy thông tin đặt phòng:', error);
    res.status(500).json({
      message: 'Có lỗi xảy ra khi lấy thông tin đặt phòng',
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

// Hàm mới để lấy thông tin user đã đăng nhập
exports.getUserBookingInfo = async (req, res) => {
  try {
    const userId = req.user.user_id;
    
    const userInfo = await knex("Users")
      .where("user_id", userId)
      .select("full_name", "phone_number", "email")
      .first();

    if (!userInfo) {
      return res.status(404).json({
        message: "Không tìm thấy thông tin người dùng"
      });
    }

    res.status(200).json(userInfo);
  } catch (error) {
    console.error("Error fetching user booking info:", error);
    res.status(500).json({
      message: "Lỗi khi lấy thông tin đặt phòng",
      error: error.message
    });
  }
};
