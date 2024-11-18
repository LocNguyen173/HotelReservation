const express = require('express');
const router = express.Router();
const bookingController = require('../../controllers/customer/booking-controller');
const { authMiddleware } = require('../../middleware/auth');

/**
 * @swagger
 * /api/customer/bookings/profile:
 *   get:
 *     tags:
 *       - Customer/Bookings
 *     summary: Lấy thông tin người dùng cho đặt phòng
 *     description: Lấy thông tin cá nhân của người dùng đã đăng nhập để sử dụng cho đặt phòng
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 full_name:
 *                   type: string
 *                 phone_number:
 *                   type: string
 *                 email:
 *                   type: string
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/profile', authMiddleware, bookingController.getUserBookingInfo);

/**
 * @swagger
 * /api/customer/bookings/history:
 *   get:
 *     tags:
 *       - Customer/Bookings
 *     summary: Lấy lịch sử đặt phòng
 *     description: Lấy toàn bộ lịch sử đặt phòng của khách hàng
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/PageParam'
 *       - $ref: '#/components/parameters/PerPageParam'
 *       - name: sort
 *         in: query
 *         description: Sắp xếp theo trường
 *         schema:
 *           type: string
 *           default: created_at
 *       - name: order
 *         in: query
 *         description: Thứ tự sắp xếp
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     bookings:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Booking'
 *                     pagination:
 *                       $ref: '#/components/schemas/Pagination'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/history', authMiddleware, bookingController.getBookingHistory);

/**
 * @swagger
 * /api/customer/bookings/{booking_id}:
 *   get:
 *     tags:
 *       - Customer/Bookings
 *     summary: Lấy chi tiết đặt phòng
 *     description: Lấy thông tin chi tiết của một đơn đặt phòng
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: booking_id
 *         in: path
 *         required: true
 *         description: ID của đơn đặt phòng
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BookingDetail'
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/:booking_id', authMiddleware, bookingController.getBookingDetails);

/**
 * @swagger
 * /api/customer/bookings:
 *   post:
 *     tags:
 *       - Customer/Bookings
 *     summary: Tạo đơn đặt phòng mới
 *     description: Tạo một đơn đặt phòng mới cho khách hàng
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - room_type_id
 *               - check_in_date
 *               - check_out_date
 *               - number_of_guests
 *             properties:
 *               room_type_id:
 *                 type: integer
 *                 description: ID loại phòng
 *               check_in_date:
 *                 type: string
 *                 format: date
 *                 description: Ngày nhận phòng
 *               check_out_date:
 *                 type: string
 *                 format: date
 *                 description: Ngày trả phòng
 *               number_of_guests:
 *                 type: integer
 *                 description: Số lượng khách
 *               guest_info:
 *                 type: object
 *                 properties:
 *                   full_name:
 *                     type: string
 *                   phone_number:
 *                     type: string
 *                   email:
 *                     type: string
 *               services:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     service_id:
 *                       type: integer
 *                     quantity:
 *                       type: integer
 *               use_profile_info:
 *                 type: boolean
 *                 description: Sử dụng thông tin từ profile
 *     responses:
 *       201:
 *         description: Tạo đặt phòng thành công
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.post('/', authMiddleware, bookingController.createBooking);

/**
 * @swagger
 * /api/customer/bookings/{booking_id}/cancel:
 *   post:
 *     tags:
 *       - Customer/Bookings
 *     summary: Hủy đơn đặt phòng
 *     description: Hủy một đơn đặt phòng đã tạo
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: booking_id
 *         in: path
 *         required: true
 *         description: ID của đơn đặt phòng cần hủy
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success200'
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.post('/:booking_id/cancel', authMiddleware, bookingController.cancelBooking);

/**
 * @swagger
 * /api/customer/bookings/my-bookings/all:
 *   get:
 *     tags:
 *       - Customer/Bookings
 *     summary: Lấy tất cả đơn đặt phòng
 *     description: Lấy danh sách tất cả các đơn đặt phòng của người dùng
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/PageParam'
 *       - $ref: '#/components/parameters/PerPageParam'
 *       - name: sort_by
 *         in: query
 *         description: Sắp xếp theo trường
 *         schema:
 *           type: string
 *           default: created_at
 *       - name: order
 *         in: query
 *         description: Thứ tự sắp xếp
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     bookings:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Booking'
 *                     pagination:
 *                       $ref: '#/components/schemas/Pagination'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/my-bookings/all', authMiddleware, bookingController.getAllMyBookings);

/**
 * @swagger
 * /api/customer/bookings/my-bookings/status/{status}:
 *   get:
 *     tags:
 *       - Customer/Bookings
 *     summary: Lấy đơn đặt phòng theo trạng thái
 *     description: Lấy danh sách đơn đặt phòng theo trạng thái cụ thể
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: status
 *         in: path
 *         required: true
 *         description: Trạng thái đơn đặt phòng
 *         schema:
 *           type: string
 *           enum: [Pending, Confirmed, Cancelled, Completed]
 *       - $ref: '#/components/parameters/PageParam'
 *       - $ref: '#/components/parameters/PerPageParam'
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     bookings:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Booking'
 *                     pagination:
 *                       $ref: '#/components/schemas/Pagination'
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/my-bookings/status/:status', authMiddleware, bookingController.getBookingsByStatus);

module.exports = router;
