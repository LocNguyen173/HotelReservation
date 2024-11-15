const express = require('express');
const router = express.Router();
const bookingController = require('../../controllers/customer/booking-controller');
const authMiddleware = require('../../middleware/auth');

router.get('/user-info', authMiddleware, bookingController.getUserBookingInfo);
router.get('/history', authMiddleware, bookingController.getBookingHistory);
router.get('/:booking_id', authMiddleware, bookingController.getBookingDetails);
router.post('/', authMiddleware, bookingController.createBooking);
router.post('/:booking_id/cancel', authMiddleware, bookingController.cancelBooking);

module.exports = router;
