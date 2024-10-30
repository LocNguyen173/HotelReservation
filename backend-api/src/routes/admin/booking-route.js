const express = require('express');
const router = express.Router();
const bookingController = require('../../controllers/admin/booking-controller');

// Route để admin xem tất cả các đặt phòng
router.get('/admin/bookings', bookingController.getAllBookings);

// Route để admin xem chi tiết đặt phòng
router.get('/admin/bookings/:booking_id', bookingController.getBookingDetails);

// Route để admin cập nhật trạng thái đặt phòng
router.put('/admin/bookings/:booking_id/status', bookingController.updateBookingStatus);

// Route để admin hủy đặt phòng
router.delete('/admin/bookings/:booking_id', bookingController.cancelBooking);


module.exports = router;