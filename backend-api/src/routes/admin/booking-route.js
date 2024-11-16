const express = require('express');
const router = express.Router();
const bookingController = require('../../controllers/admin/booking-controller');


// Định nghĩa các routes với prefix /admin/bookings
router.get('/admin/bookings', bookingController.getAllBookings);
router.get('/admin/bookings/:booking_id', bookingController.getBookingDetails);
router.put('/admin/bookings/:booking_id/status', bookingController.updateBookingStatus);
router.delete('/admin/bookings/:booking_id', bookingController.cancelBooking);




module.exports = router;