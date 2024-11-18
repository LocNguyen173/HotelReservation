const express = require('express');
const router = express.Router();
const bookingController = require('../../controllers/customer/booking-controller');
const { authMiddleware } = require('../../middleware/auth');

/**
 * @swagger
 * /api/customer/booking/s:
 *   get:
 *     tags: 
 *       - Customer/Bookings
 *     summary: Lấy danh sách đặt phòng của khách hàng
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: page
 *         in: query
 *         description: Số trang
 *         schema:
 *           type: integer
 *           default: 1
 *       - name: per_page
 *         in: query
 *         description: Số lượng item trên mỗi trang
 *         schema:
 *           type: integer
 *           default: 10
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
 *       - name: status
 *         in: query
 *         description: Lọc theo trạng thái
 *         schema:
 *           type: string
 *           enum: [Pending, Confirmed, Cancelled, Completed, all]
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
 *                         type: object
 *                     pagination:
 *                       $ref: '#/components/schemas/Pagination'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/', authMiddleware, bookingController.getCustomerBookings);

/**
 * @swagger
 * /api/customer/bookings/:
 *   post:
 *     tags:
 *       - Customer/Bookings
 *     summary: Tạo đơn đặt phòng mới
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
 *               check_in_date:
 *                 type: string
 *                 format: date
 *               check_out_date:
 *                 type: string
 *                 format: date
 *               number_of_guests:
 *                 type: integer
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
 *     responses:
 *       201:
 *         description: Đặt phòng thành công
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.post('/', authMiddleware, bookingController.createBooking);

/**
 * @swagger
 * /api/customer/bookings/{booking_id}:
 *   get:
 *     tags:
 *       - Customer/Bookings
 *     summary: Lấy chi tiết đơn đặt phòng
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: booking_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Thành công
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/:booking_id', authMiddleware, bookingController.getBookingDetails);

/**
 * @swagger
 * /api/customer/bookings/{booking_id}/cancel:
 *   post:
 *     tags:
 *       - Customer/Bookings
 *     summary: Hủy đơn đặt phòng
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: booking_id
 *         in: path
 *         required: true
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
 * /api/customer/bookings/user/info:
 *   get:
 *     tags:
 *       - Customer/Bookings
 *     summary: Lấy thông tin người dùng cho đặt phòng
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
router.get('/user/info', authMiddleware, bookingController.getUserBookingInfo);

/**
 * @swagger
 * /api/customer/bookings/history:
 *   get:
 *     tags: [Customer/Bookings]
 *     summary: Lấy lịch sử đặt phòng
 *     description: Lấy toàn bộ lịch sử đặt phòng của khách hàng
 *     parameters:
 *       - name: page
 *         in: query
 *         description: Số trang
 *         schema:
 *           type: integer
 *           default: 1
 *       - name: per_page
 *         in: query
 *         description: Số lượng item trên mỗi trang
 *         schema:
 *           type: integer
 *           default: 10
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

/**
 * @swagger
 * /api/customer/bookings/my-bookings/all:
 *   get:
 *     tags: [Customer/Bookings]
 *     summary: Lấy tất cả đơn đặt phòng
 *     description: Lấy danh sách tất cả các đơn đặt phòng của người dùng
 *     parameters:
 *       - name: page
 *         in: query
 *         description: Số trang
 *         schema:
 *           type: integer
 *           default: 1
 *       - name: per_page
 *         in: query
 *         description: Số lượng item trên mỗi trang
 *         schema:
 *           type: integer
 *           default: 10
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

module.exports = router;
