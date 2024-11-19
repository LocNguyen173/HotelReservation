const db = require("../../db/knex");

// Lấy tất cả đặt phòng của một khách hàng cụ thể
exports.getCustomerBookings = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const {
      page = 1,
      limit = 10,
      sort = "created_at",
      order = "desc",
      status,
    } = req.query;

    // Query cơ bản
    let query = db("Bookings")
      .join("Rooms", "Bookings.room_id", "Rooms.room_id")
      .join("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .leftJoin(
        "BookingServices",
        "Bookings.booking_id",
        "BookingServices.booking_id"
      )
      .leftJoin("Services", "BookingServices.service_id", "Services.service_id")
      .leftJoin("GuestInfo", "Bookings.booking_id", "GuestInfo.booking_id")
      .where(function () {
        this.where("Bookings.created_by", userId).orWhere(
          "Bookings.user_id",
          userId
        );
      });

    // Thêm điều kiện lọc theo status nếu có
    if (status && status !== "all") {
      query = query.where("Bookings.booking_status", status);
    }

    // Lấy danh sách đặt phòng
    const bookings = await query
      .select(
        "Bookings.*",
        "Rooms.room_number",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        db.raw("GROUP_CONCAT(DISTINCT Services.service_name) as services"),
        "GuestInfo.full_name as guest_name",
        "GuestInfo.phone_number as guest_phone",
        "GuestInfo.email as guest_email"
      )
      .groupBy("Bookings.booking_id")
      .orderBy(sort, order)
      .limit(limit)
      .offset((page - 1) * limit);

    // Đếm tổng số đơn đặt phòng
    let countQuery = db("Bookings").where(function () {
      this.where("created_by", userId).orWhere("user_id", userId);
    });
    if (status && status !== "all") {
      countQuery = countQuery.where("booking_status", status);
    }
    const [{ count }] = await countQuery.count("* as count");

    // Format dữ liệu trả về
    const formattedBookings = bookings.map((booking) => ({
      booking_id: booking.booking_id,
      room_number: booking.room_number,
      room_type: booking.type_name,
      check_in_date: booking.check_in_date,
      check_out_date: booking.check_out_date,
      total_price: new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(booking.total_price),
      booking_status: booking.booking_status,
      created_at: new Date(booking.created_at).toLocaleString("vi-VN"),
      services: booking.services ? booking.services.split(",") : [],
      can_cancel: canCancelBooking(booking),
      booking_type: booking.user_id ? "profile" : "guest",
      guest_info: !booking.user_id
        ? {
            name: booking.guest_name,
            phone: booking.guest_phone,
            email: booking.guest_email,
          }
        : null,
    }));

    res.status(200).json({
      success: true,
      data: {
        bookings: formattedBookings,
        pagination: {
          current_page: parseInt(page),
          total_pages: Math.ceil(count / limit),
          total_items: count,
          items_per_page: parseInt(limit),
        },
      },
    });
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đặt phòng:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi khi lấy danh sách đặt phòng",
      error: error.message,
    });
  }
};

// Tạo đặt phòng cho khách hàng
exports.createBooking = async (req, res) => {
  const trx = await db.transaction();

  try {
    const {
      room_type_id,
      check_in_date,
      check_out_date,
      number_of_guests,
      guest_info,
      services = [],
      use_profile_info = false,
    } = req.body;

    // Validate dữ liệu đầu vào cơ bản
    if (
      !room_type_id ||
      !check_in_date ||
      !check_out_date ||
      !number_of_guests
    ) {
      return res.status(400).json({
        message: "Thiếu thông tin đặt phòng",
        received: {
          room_type_id,
          check_in_date,
          check_out_date,
          number_of_guests,
        },
      });
    }

    // Kiểm tra user authentication
    if (!req.user || !req.user.user_id) {
      return res.status(401).json({
        message: "Unauthorized - Vui lòng đăng nhập",
      });
    }

    // Chỉ lấy userId khi use_profile_info = true
    const userId = use_profile_info ? req.user.user_id : null;
    console.log("User ID from token:", userId);

    // Xử lý thông tin khách
    let bookingGuestInfo = null;
    if (use_profile_info) {
      // Lấy thông tin user từ database khi sử dụng profile
      const userInfo = await trx("Users")
        .where("user_id", userId)
        .select("full_name", "phone_number", "email")
        .first();

      if (!userInfo) {
        return res.status(404).json({
          message: "Không tìm thấy thông tin người dùng",
        });
      }
      bookingGuestInfo = null;
    } else {
      // Validate guest_info khi nhập thông tin mới
      if (!guest_info?.full_name || !guest_info?.phone_number) {
        return res.status(400).json({
          message: "Vui lòng cung cấp họ tên và số điện thoại",
        });
      }
      bookingGuestInfo = guest_info;
    }

    // Tìm phòng trống
    const availableRoom = await trx("Rooms")
      .where({
        room_type_id: room_type_id,
        status: "Available",
      })
      .whereNotExists(function () {
        this.select("*")
          .from("Bookings")
          .whereRaw("Bookings.room_id = Rooms.room_id")
          .where(function () {
            this.whereBetween("check_in_date", [
              check_in_date,
              check_out_date,
            ]).orWhereBetween("check_out_date", [
              check_in_date,
              check_out_date,
            ]);
          })
          .whereNot("booking_status", "Cancelled");
      })
      .first();

    console.log("Available room:", availableRoom);

    if (!availableRoom) {
      throw new Error("Không có phòng trống cho thời gian này");
    }

    // Lọc bỏ service có id = 0 và chuyển đổi sang số
    const validServices = services
      .filter((service) => service.service_id > 0)
      .map((service) => ({
        ...service,
        service_id: Number(service.service_id),
      }));

    // Tính tổng tiền phòng
    const roomType = await trx("RoomTypes")
      .where("room_type_id", room_type_id)
      .select("base_price")
      .first();

    if (!roomType) {
      throw new Error("Không tìm thấy thông tin loại phòng");
    }

    const numberOfNights = Math.ceil(
      (new Date(check_out_date) - new Date(check_in_date)) /
        (1000 * 60 * 60 * 24)
    );

    // Chuyển đổi giá phòng sang số
    let basePrice = 0;
    if (typeof roomType.base_price === "string") {
      // Xử lý chuỗi định dạng "x.xxx.xxx"
      basePrice = parseInt(roomType.base_price.replace(/\./g, ""));
    } else {
      basePrice = parseInt(roomType.base_price);
    }

    if (isNaN(basePrice) || basePrice <= 0) {
      throw new Error("Giá phòng không hợp lệ");
    }

    const totalRoomPrice = basePrice * numberOfNights;

    // Tính tổng tiền dịch vụ
    let totalServicePrice = 0;
    if (validServices.length > 0) {
      const serviceDetails = await trx("Services")
        .whereIn(
          "service_id",
          validServices.map((s) => s.service_id)
        )
        .select("service_id", "price");

      totalServicePrice = validServices.reduce((total, service) => {
        const serviceDetail = serviceDetails.find(
          (s) => s.service_id === service.service_id
        );
        if (!serviceDetail) return total;

        let servicePrice = 0;
        if (typeof serviceDetail.price === "string") {
          servicePrice = parseInt(serviceDetail.price.replace(/\./g, ""));
        } else {
          servicePrice = parseInt(serviceDetail.price);
        }

        return total + servicePrice * service.quantity;
      }, 0);
    }

    // Tính tổng tiền cuối cùng (bỏ các số 0 thừa ở cuối)
    const totalPrice = parseInt(totalRoomPrice + totalServicePrice);

    // Log để kiểm tra
    console.log("Calculation details:", {
      basePrice,
      numberOfNights,
      totalRoomPrice,
      totalServicePrice,
      totalPrice,
      formattedPrice: new Intl.NumberFormat("vi-VN").format(totalPrice),
    });

    // Kiểm tra giá trị hợp lệ
    if (totalPrice <= 0) {
      throw new Error("Tổng tiền phải lớn hơn 0");
    }

    // Giới hạn 10 chữ số theo schema decimal(10,0)
    if (totalPrice >= 10000000000) {
      throw new Error("Tổng tiền vượt quá giới hạn cho phép");
    }

    // Tạo booking record với user_id có thể null
    const bookingData = {
      room_id: availableRoom.room_id,
      user_id: use_profile_info ? req.user.user_id : null,
      created_by: req.user.user_id,
      check_in_date,
      check_out_date,
      total_price: totalPrice,
      number_of_guests,
      booking_status: "Pending",
      created_at: new Date(),
    };

    console.log("Booking data to insert:", bookingData);
    const [bookingId] = await trx("Bookings").insert(bookingData);

    // Luôn lưu guest info khi không dùng profile
    if (!use_profile_info && bookingGuestInfo) {
      const guestInfoData = {
        booking_id: bookingId,
        full_name: bookingGuestInfo.full_name,
        phone_number: bookingGuestInfo.phone_number,
        email: bookingGuestInfo.email,
      };

      console.log("Guest info to insert:", guestInfoData);
      await trx("GuestInfo").insert(guestInfoData);
    }

    // Lưu thông tin dịch vụ nếu có
    if (validServices.length > 0) {
      const bookingServices = validServices.map((service) => ({
        booking_id: bookingId,
        service_id: service.service_id,
        quantity: service.quantity,
      }));

      console.log("Booking services to insert:", bookingServices);
      await trx("BookingServices").insert(bookingServices);
    }

    await trx.commit();

    res.status(201).json({
      message: "Đặt phòng thành công",
      booking_id: bookingId,
      room_number: availableRoom.room_number,
      total_price: totalPrice,
      formatted_total_price: new Intl.NumberFormat("vi-VN").format(totalPrice),
      service_price: totalServicePrice,
      formatted_service_price: new Intl.NumberFormat("vi-VN").format(
        totalServicePrice
      ),
      room_price: totalRoomPrice,
      formatted_room_price: new Intl.NumberFormat("vi-VN").format(
        totalRoomPrice
      ),
    });
  } catch (error) {
    await trx.rollback();
    console.error("Lỗi khi tạo đặt phòng:", error);
    res.status(500).json({
      message: error.message || "Có lỗi xảy ra khi đặt phòng",
      error: error.stack,
    });
  }
};

// Hủy đặt phòng
exports.cancelBooking = async (req, res) => {
  try {
    const { booking_id } = req.params;
    const user_id = req.user.user_id;

    // Kiểm tra đơn đặt phòng tồn tại
    const booking = await db("Bookings")
      .leftJoin("GuestInfo", "Bookings.booking_id", "GuestInfo.booking_id")
      .where("Bookings.booking_id", booking_id)
      .where(function () {
        this.where("Bookings.created_by", user_id).orWhere(
          "Bookings.user_id",
          user_id
        );
      })
      .first();

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy đơn đặt phòng",
      });
    }

    // Kiểm tra điều kiện hủy
    const canCancel = canCancelBooking(booking);
    if (!canCancel) {
      return res.status(400).json({
        success: false,
        message: "Đã quá thời hạn cho phép hủy đơn đặt phòng",
      });
    }

    // Thực hiện hủy đơn
    await db("Bookings").where("booking_id", booking_id).update({
      booking_status: "Cancelled",
      updated_at: db.fn.now(),
    });

    return res.status(200).json({
      success: true,
      message: "Hủy đơn đặt phòng thành công",
    });
  } catch (error) {
    console.error("Lỗi khi hủy đơn đặt phòng:", error);
    return res.status(500).json({
      success: false,
      message: "Đã có lỗi xảy ra khi hủy đơn đặt phòng",
      error: error.message,
    });
  }
};

// Lấy chi tiết một đặt phòng cụ thể
exports.getBookingDetails = async (req, res) => {
  try {
    const { booking_id } = req.params;

    const booking = await db("Bookings")
      .leftJoin("Users", "Bookings.user_id", "Users.user_id")
      .leftJoin("GuestInfo", "Bookings.booking_id", "GuestInfo.booking_id")
      .leftJoin("Rooms", "Bookings.room_id", "Rooms.room_id")
      .leftJoin("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .where("Bookings.booking_id", booking_id)
      .select(
        "Bookings.*",
        "Rooms.room_number",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        db.raw(`
          COALESCE(Users.full_name, GuestInfo.full_name) as customer_name,
          COALESCE(Users.phone_number, GuestInfo.phone_number) as customer_phone,
          COALESCE(Users.email, GuestInfo.email) as customer_email
        `)
      )
      .first();

    if (!booking) {
      return res.status(404).json({
        message: "Không tìm thấy thông tin đặt phòng",
      });
    }

    // Lấy thông tin dịch vụ đã đặt
    const services = await db("BookingServices")
      .join("Services", "BookingServices.service_id", "Services.service_id")
      .where("booking_id", booking_id)
      .select(
        "Services.service_name",
        "Services.price as unit_price",
        "BookingServices.quantity",
        db.raw("BookingServices.quantity * Services.price as total_price")
      );

    // Tính tổng tiền dịch vụ
    const totalServicePrice = services.reduce(
      (total, service) => total + service.total_price,
      0
    );

    res.json({
      ...booking,
      services,
      price_breakdown: {
        room_price:
          booking.base_price *
          Math.ceil(
            (new Date(booking.check_out_date) -
              new Date(booking.check_in_date)) /
              (1000 * 60 * 60 * 24)
          ),
        service_price: totalServicePrice,
        total_price: booking.total_price,
      },
    });
  } catch (error) {
    console.error("Lỗi khi lấy thông tin đặt phòng:", error);
    res.status(500).json({
      message: "Có lỗi xảy ra khi lấy thông tin đặt phòng",
      error: error.message,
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
  try {
    const now = new Date();
    const checkInDate = new Date(booking.check_in_date);
    const bookingCreated = new Date(booking.created_at);

    // Kiểm tra trạng thái
    if (!["Pending", "Confirmed"].includes(booking.booking_status)) {
      console.log("Không thể hủy do trạng thái:", booking.booking_status);
      return false;
    }

    // Kiểm tra thời gian đặt
    const hoursSinceBooking = (now - bookingCreated) / (1000 * 60 * 60);
    if (hoursSinceBooking <= 1) {
      console.log("Có thể hủy do trong vòng 1h sau khi đặt");
      return true;
    }

    // Kiểm tra thời gian check-in
    const hoursUntilCheckIn = (checkInDate - now) / (1000 * 60 * 60);
    const canCancel = hoursUntilCheckIn > 24;
    console.log("Số giờ còn lại đến check-in:", hoursUntilCheckIn);
    console.log("Có thể hủy:", canCancel);

    return canCancel;
  } catch (error) {
    console.error("Lỗi khi kiểm tra chính sách hủy:", error);
    return false;
  }
}

// Hàm mới để lấy thông tin user đã đăng nhập
exports.getUserBookingInfo = async (req, res) => {
  try {
    const userId = req.user.user_id;

    const userInfo = await db("Users")
      .where("user_id", userId)
      .select("full_name", "phone_number", "email")
      .first();

    if (!userInfo) {
      return res.status(404).json({
        message: "Không tìm thấy thông tin người dùng",
      });
    }

    res.status(200).json(userInfo);
  } catch (error) {
    console.error("Error fetching user booking info:", error);
    res.status(500).json({
      message: "Lỗi khi lấy thông tin đặt phòng",
      error: error.message,
    });
  }
};
// Lấy tất cả đơn đặt phòng của khách hàng
exports.getAllMyBookings = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const {
      page = 1,
      limit = 10,
      sort_by = "created_at",
      order = "desc",
    } = req.query;
    const offset = (page - 1) * limit;

    // Query lấy danh sách đặt phòng
    const bookings = await db("Bookings")
      .join("Rooms", "Bookings.room_id", "Rooms.room_id")
      .join("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .leftJoin(
        "BookingServices",
        "Bookings.booking_id",
        "BookingServices.booking_id"
      )
      .leftJoin("Services", "BookingServices.service_id", "Services.service_id")
      .where("Bookings.user_id", userId)
      .select(
        "Bookings.*",
        "Rooms.room_number",
        "RoomTypes.type_name",
        "RoomTypes.base_price",
        db.raw("GROUP_CONCAT(DISTINCT Services.service_name) as services")
      )
      .groupBy("Bookings.booking_id")
      .orderBy(sort_by, order)
      .limit(limit)
      .offset(offset);

    // Đếm tổng số đơn đặt phòng
    const [{ total }] = await db("Bookings")
      .where("user_id", userId)
      .count("* as total");

    res.json({
      success: true,
      data: {
        bookings: bookings.map((booking) => ({
          booking_id: booking.booking_id,
          room_number: booking.room_number,
          room_type: booking.type_name,
          check_in_date: booking.check_in_date,
          check_out_date: booking.check_out_date,
          total_price: new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(booking.total_price),
          booking_status: booking.booking_status,
          created_at: new Date(booking.created_at).toLocaleString("vi-VN"),
          services: booking.services ? booking.services.split(",") : [],
          can_cancel: canCancelBooking(booking),
        })),
        pagination: {
          current_page: parseInt(page),
          total_pages: Math.ceil(total / limit),
          total_items: total,
          items_per_page: parseInt(limit),
        },
      },
    });
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đặt phòng:", error);
    res.status(500).json({
      success: false,
      message: "Đã có lỗi xảy ra khi lấy danh sách đặt phòng",
      error: error.message,
    });
  }
};

// Lấy đơn đặt phòng theo trạng thái
exports.getBookingsByStatus = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { status } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    // Validate status
    const validStatuses = ["Pending", "Confirmed", "Cancelled", "Completed"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Trạng thái không hợp lệ",
      });
    }

    const bookings = await db("Bookings")
      .join("Rooms", "Bookings.room_id", "Rooms.room_id")
      .join("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .where({
        "Bookings.user_id": userId,
        "Bookings.booking_status": status,
      })
      .select("Bookings.*", "Rooms.room_number", "RoomTypes.type_name")
      .orderBy("Bookings.created_at", "desc")
      .limit(limit)
      .offset(offset);

    // Đếm tổng số đơn theo trạng thái
    const [{ total }] = await db("Bookings")
      .where({
        user_id: userId,
        booking_status: status,
      })
      .count("* as total");

    res.json({
      success: true,
      data: {
        bookings: bookings.map((booking) => ({
          ...booking,
          total_price: new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(booking.total_price),
          created_at: new Date(booking.created_at).toLocaleString("vi-VN"),
        })),
        pagination: {
          current_page: parseInt(page),
          total_pages: Math.ceil(total / limit),
          total_items: total,
          items_per_page: parseInt(limit),
        },
      },
    });
  } catch (error) {
    console.error("Lỗi khi lọc đơn đặt phòng:", error);
    res.status(500).json({
      success: false,
      message: "Đã có lỗi xảy ra khi lọc đơn đặt phòng",
      error: error.message,
    });
  }
};

// Hàm kiểm tra có thể hủy đơn không
function canCancelBooking(booking) {
  const now = new Date();
  const checkInDate = new Date(booking.check_in_date);
  const bookingCreated = new Date(booking.created_at);

  // Chỉ có thể hủy đơn Pending hoặc Confirmed
  if (!["Pending", "Confirmed"].includes(booking.booking_status)) {
    return false;
  }

  // Có thể hủy trong vòng 1 giờ sau khi đặt
  const hoursSinceBooking = (now - bookingCreated) / (1000 * 60 * 60);
  if (hoursSinceBooking <= 1) {
    return true;
  }

  // Hoặc có thể hủy trước 24h so với check-in
  const hoursUntilCheckIn = (checkInDate - now) / (1000 * 60 * 60);
  return hoursUntilCheckIn > 24;
}

exports.searchAvailableRooms = async (req, res) => {
  try {
    const { check_in_date, check_out_date, guests } = req.query;

    // Validate đầu vào
    if (!check_in_date || !check_out_date || !guests) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng nhập đầy đủ thông tin tìm kiếm",
      });
    }

    // Kiểm tra ngày hợp lệ
    const checkIn = new Date(check_in_date);
    const checkOut = new Date(check_out_date);
    const today = new Date();

    if (checkIn < today) {
      return res.status(400).json({
        success: false,
        message: "Ngày check-in không thể là ngày trong quá khứ",
      });
    }

    if (checkOut <= checkIn) {
      return res.status(400).json({
        success: false,
        message: "Ngày check-out phải sau ngày check-in",
      });
    }

    // Query tìm phòng trống
    const availableRooms = await db("RoomTypes")
      .select(
        "RoomTypes.*",
        db.raw("COUNT(DISTINCT Rooms.room_id) as available_rooms")
      )
      .leftJoin("Rooms", "RoomTypes.room_type_id", "Rooms.room_type_id")
      .where("RoomTypes.capacity", ">=", guests)
      .whereNotExists(function () {
        this.select("*")
          .from("Bookings")
          .whereRaw("Bookings.room_id = Rooms.room_id")
          .where(function () {
            this.whereBetween("check_in_date", [check_in_date, check_out_date])
              .orWhereBetween("check_out_date", [check_in_date, check_out_date])
              .orWhere(function () {
                this.where("check_in_date", "<=", check_in_date).andWhere(
                  "check_out_date",
                  ">=",
                  check_out_date
                );
              });
          })
          .whereNot("booking_status", "Cancelled");
      })
      .groupBy("RoomTypes.room_type_id")
      .having("available_rooms", ">", 0);

    res.json({
      success: true,
      data: availableRooms,
    });
  } catch (error) {
    console.error("Lỗi khi tìm kiếm phòng:", error);
    res.status(500).json({
      success: false,
      message: "Đã có lỗi xảy ra khi tìm kiếm phòng",
      error: error.message,
    });
  }
};

//  middleware kiểm tra trạng thái
const validateBookingStatus = async (req, res, next) => {
  const { bookingId } = req.params;
  const { newStatus } = req.body;

  const booking = await db("Bookings").where("booking_id", bookingId).first();

  const validTransitions = {
    Pending: ["Confirmed", "Cancelled"],
    Confirmed: ["Completed", "Cancelled"],
    Completed: [],
    Cancelled: [],
  };

  if (!validTransitions[booking.booking_status].includes(newStatus)) {
    return res.status(400).json({
      success: false,
      message: "Trạng thái không hợp lệ",
    });
  }

  next();
};
