const db = require('../../db/knex');

// Lấy tất cả đặt phòng của một khách hàng cụ thể
exports.getCustomerBookings = async (req, res) => {
  const customerId = req.user.user_id; // Giả sử user_id được lưu trong token
  const { page = 1, limit = 10, sort = 'check_in_date', order = 'desc' } = req.query;
  try {
    const bookings = await db('Bookings')
      .where('customer_id', customerId)
      .orderBy(sort, order)
      .limit(limit)
      .offset((page - 1) * limit)
      .select('*');
    
    const total = await db('Bookings').where('customer_id', customerId).count('* as count').first();
    
    res.status(200).json({
      bookings,
      currentPage: parseInt(page),
      totalPages: Math.ceil(total.count / limit),
      totalBookings: total.count
    });
  } catch (error) {
    console.error('Lỗi khi lấy danh sách đặt phòng:', error);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách đặt phòng', error: error.message });
  }
};

// Tạo đặt phòng mới
exports.createBooking = async (req, res) => {
  const { room_id, check_in_date, check_out_date, number_of_guests } = req.body;
  const customer_id = req.user.user_id;

  try {
    const room = await db('Rooms').where('room_id', room_id).first();
    if (!room) {
      return res.status(404).json({ message: 'Không tìm thấy phòng' });
    }

    if (number_of_guests > room.capacity) {
      return res.status(400).json({ message: 'Số lượng khách vượt quá sức chứa của phòng' });
    }

    const isRoomAvailable = await checkRoomAvaailability(room_id, check_in_date, check_out_date);
    if (!isRoomAvailable) {
      return res.status(400).json({ message: 'Phòng không có sẵn trong khoảng thời gian này' });
    }

    const nights = Math.ceil((new Date(check_out_date) - new Date(check_in_date)) / (1000 * 60 * 60 * 24));
    const total_price = nights * room.price_per_night;

    const [bookingId] = await db('Bookings').insert({
      customer_id,
      room_id,
      check_in_date,
      check_out_date,
      number_of_guests,
      total_price,
      status: 'Confirmed'
    });

    res.status(201).json({ message: 'Đặt phòng thành công', booking_id: bookingId, total_price });
  } catch (error) {
    console.error('Lỗi khi tạo đặt phòng:', error);
    res.status(500).json({ message: 'Lỗi khi tạo đặt phòng', error: error.message });
  }
};

// Hủy đặt phòng
exports.cancelBooking = async (req, res) => {
  const { booking_id } = req.params;
  const customer_id = req.user.user_id;

  try {
    const booking = await db('Bookings')
      .where({ booking_id, customer_id })
      .first();

    if (!booking) {
      return res.status(404).json({ message: 'Không tìm thấy đặt phòng' });
    }

    // Kiểm tra xem có thể hủy không (ví dụ: đặt phòng phải trước ngày check-in ít nhất 24 giờ)
    const canCancel = await checkCancellationPolicy(booking);
    if (!canCancel) {
      return res.status(400).json({ message: 'Không thể hủy đặt phòng này' });
    }

    await db('Bookings')
      .where({ booking_id })
      .update({ status: 'Cancelled' });

    res.status(200).json({ message: 'Đặt phòng đã được hủy thành công' });
  } catch (error) {
    console.error('Lỗi khi hủy đặt phòng:', error);
    res.status(500).json({ message: 'Lỗi khi hủy đặt phòng', error: error.message });
  }
};

// Lấy chi tiết một đặt phòng cụ thể
exports.getBookingDetails = async (req, res) => {
  const { booking_id } = req.params;
  const customer_id = req.user.user_id;

  try {
    const booking = await db('Bookings')
      .join('Rooms', 'Bookings.room_id', 'Rooms.room_id')
      .join('Hotels', 'Rooms.hotel_id', 'Hotels.hotel_id')
      .where({ 'Bookings.booking_id': booking_id, 'Bookings.customer_id': customer_id })
      .select('Bookings.*', 'Rooms.room_number', 'Rooms.room_type', 'Hotels.name as hotel_name', 'Hotels.address')
      .first();

    if (!booking) {
      return res.status(404).json({ message: 'Không tìm thấy đặt phòng' });
    }

    res.status(200).json(booking);
  } catch (error) {
    console.error('Lỗi khi lấy chi tiết đặt phòng:', error);
    res.status(500).json({ message: 'Lỗi khi lấy chi tiết đặt phòng', error: error.message });
  }
};

// Hàm phụ trợ để kiểm tra tính khả dụng của phòng
async function checkRoomAvailability(room_id, check_in_date, check_out_date) {
  const overlappingBookings = await db('Bookings')
    .where('room_id', room_id)
    .where(function() {
      this.where(function() {
        this.where('check_in_date', '>=', check_in_date)
          .andWhere('check_in_date', '<', check_out_date);
      }).orWhere(function() {
        this.where('check_out_date', '>', check_in_date)
          .andWhere('check_out_date', '<=', check_out_date);
      }).orWhere(function() {
        this.where('check_in_date', '<=', check_in_date)
          .andWhere('check_out_date', '>=', check_out_date);
      });
    })
    .andWhere('status', '!=', 'Cancelled')
    .count('* as count')
    .first();

  return overlappingBookings.count === 0;
}

// Hàm phụ trợ để kiểm tra chính sách hủy phòng
async function checkCancellationPolicy(booking) {
  const now = new Date();
  const checkInDate = new Date(booking.check_in_date);
  const hoursUntilCheckIn = (checkInDate - now) / (1000 * 60 * 60);

  // Ví dụ: cho phép hủy nếu còn hơn 24 giờ đến ngày check-in
  return hoursUntilCheckIn > 24;
}