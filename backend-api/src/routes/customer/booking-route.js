const express = require('express');
const router = express.Router();
const bookingController = require('../../controllers/customer/booking-controller');
const { authMiddleware } = require('../../middleware/auth');

router.get('/', authMiddleware, bookingController.getCustomerBookings);
router.post('/', bookingController.createBooking);
router.get('/:booking_id', bookingController.getBookingDetails);
router.post('/:booking_id/cancel', authMiddleware, bookingController.cancelBooking);
router.get('/user/info', authMiddleware, bookingController.getUserBookingInfo);
router.get('/profile', bookingController.getUserBookingInfo);

module.exports = router;
