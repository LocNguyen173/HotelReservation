const express = require('express');
const router = express.Router();
const bookingController = require('../../controllers/admin/booking-controller');


// Định nghĩa các routes với prefix /admin/bookings
router.get('/', bookingController.getAllBookings);
router.get('/:booking_id', bookingController.getBookingDetails);
router.put('/:booking_id/status', bookingController.updateBookingStatus);
router.delete('/:booking_id', bookingController.cancelBooking);




module.exports = router;