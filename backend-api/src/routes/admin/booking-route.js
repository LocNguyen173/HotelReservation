const express = require("express");
const router = express.Router();
const bookingController = require("../../controllers/admin/booking-controller");

/**
 * @swagger
 * /api/admin/bookings:
 *   get:
 *     tags: [Admin/Bookings]
 *     summary: Lấy danh sách tất cả các đơn đặt phòng
 *     description: Trả về danh sách đơn đặt phòng có phân trang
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
 *       - name: search
 *         in: query
 *         description: Từ khóa tìm kiếm (tên khách hàng, số điện thoại)
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lấy danh sách đặt phòng thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 bookings:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       booking_id:
 *                         type: integer
 *                       user_id:
 *                         type: integer
 *                       room_id:
 *                         type: integer
 *                       full_name:
 *                         type: string
 *                       phone_number:
 *                         type: string
 *                       room_number:
 *                         type: string
 *                       room_status:
 *                         type: string
 *                       check_in_date:
 *                         type: string
 *                         format: date
 *                       check_out_date:
 *                         type: string
 *                         format: date
 *                       booking_status:
 *                         type: string
 *                 currentPage:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 totalBookings:
 *                   type: integer
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get("/", bookingController.getAllBookings);

/**
 * @swagger
 * /api/admin/bookings/{booking_id}:
 *   get:
 *     tags: [Admin/Bookings]
 *     summary: Lấy chi tiết một đơn đặt phòng
 *     parameters:
 *       - name: booking_id
 *         in: path
 *         required: true
 *         description: ID của đơn đặt phòng
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lấy chi tiết đặt phòng thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BookingDetail'
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get("/:booking_id", bookingController.getBookingDetails);

/**
 * @swagger
 * /api/admin/bookings/{booking_id}/status:
 *   put:
 *     tags: [Admin/Bookings]
 *     summary: Cập nhật trạng thái đơn đặt phòng
 *     parameters:
 *       - name: booking_id
 *         in: path
 *         required: true
 *         description: ID của đơn đặt phòng
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [Pending, Confirmed, Completed, Cancelled]
 *                 description: Trạng thái mới của đơn đặt phòng
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success200'
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.put("/:booking_id/status", bookingController.updateBookingStatus);

/**
 * @swagger
 * /api/admin/bookings/{booking_id}:
 *   delete:
 *     tags: [Admin/Bookings]
 *     summary: Hủy đơn đặt phòng
 *     parameters:
 *       - name: booking_id
 *         in: path
 *         required: true
 *         description: ID của đơn đặt phòng cần hủy
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Hủy đơn đặt phòng thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Booking cancelled successfully
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.delete("/:booking_id", bookingController.cancelBooking);

module.exports = router;
