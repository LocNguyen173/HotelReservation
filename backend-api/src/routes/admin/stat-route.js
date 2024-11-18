const express = require('express');
const router = express.Router();
const statController = require('../../controllers/admin/stat-controller');

/**
 * @swagger
 * /api/admin/dashboard-stats:
 *   get:
 *     summary: Lấy thống kê tổng quan cho dashboard
 *     description: Trả về các số liệu thống kê bao gồm tổng số phòng, đặt phòng hôm nay, tổng khách hàng và doanh thu tháng trước
 *     tags: [Admin Statistics]
 *     responses:
 *       200:
 *         description: Lấy thống kê thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalRooms:
 *                   type: integer
 *                   description: Tổng số phòng trong hệ thống
 *                 todayBookings:
 *                   type: integer
 *                   description: Số đơn đặt phòng trong ngày hôm nay
 *                 totalCustomers:
 *                   type: integer
 *                   description: Tổng số khách hàng
 *                 lastMonthRevenue:
 *                   type: number
 *                   format: float
 *                   description: Doanh thu của tháng trước
 *       500:
 *         description: Lỗi server
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Lỗi khi lấy dữ liệu thống kê"
 *                 error:
 *                   type: string
 *                   description: Chi tiết lỗi
 */
router.route('/').get(statController.getDashboardStats);

module.exports = router;
