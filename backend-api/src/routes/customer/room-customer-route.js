const express = require('express');
const router = express.Router();
const roomController = require('../../controllers/customer/room-customer-controller');
const { authMiddleware } = require('../../middleware/auth');

/**
 * @swagger
 * /api/customer/rooms-by-types:
 *   get:
 *     tags: [Rooms]
 *     summary: Lấy danh sách phòng theo loại
 *     description: Trả về danh sách các loại phòng kèm thông tin chi tiết và tiện nghi
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   room_type_id: 
 *                     type: integer
 *                   type_name:
 *                     type: string
 *                   base_price:
 *                     type: number
 *                   amenities:
 *                     type: object
 *                   images:
 *                     type: array
 *                     items:
 *                       type: string
 *                   hasAvailableRooms:
 *                     type: boolean
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/rooms-by-types', roomController.getRoomsByTypes);

/**
 * @swagger
 * /api/customer/rooms:
 *   get:
 *     tags: [Rooms]
 *     summary: Lấy danh sách phòng trống
 *     description: Trả về danh sách các phòng đang trống và có thể đặt
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   room_id:
 *                     type: integer
 *                   room_number:
 *                     type: string
 *                   type_name:
 *                     type: string
 *                   base_price:
 *                     type: number
 *                   capacity:
 *                     type: integer
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/rooms', roomController.getRoomCustomers);

/**
 * @swagger
 * /api/customer/rooms/{room_id}:
 *   get:
 *     tags: [Rooms]
 *     summary: Xem chi tiết phòng
 *     parameters:
 *       - name: room_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 room_id:
 *                   type: integer
 *                 room_number:
 *                   type: string
 *                 type_name:
 *                   type: string
 *                 base_price:
 *                   type: number
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/rooms/:room_id', roomController.getRoomDetails);

/**
 * @swagger
 * /api/customer/room-types/{id}:
 *   get:
 *     tags: [Rooms]
 *     summary: Xem chi tiết loại phòng
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 room_type_id:
 *                   type: integer
 *                 type_name:
 *                   type: string
 *                 amenities:
 *                   type: object
 *                 images:
 *                   type: array
 *                   items:
 *                     type: string
 *                 hasAvailableRooms:
 *                   type: boolean
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/room-types/:id', roomController.getRoomTypeDetail);

/**
 * @swagger
 * /api/customer/room-types/{id}/availability:
 *   get:
 *     tags: [Rooms]
 *     summary: Kiểm tra tình trạng phòng trống
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *       - name: check_in
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *       - name: check_out
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 available:
 *                   type: boolean
 *                 available_count:
 *                   type: integer
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/room-types/:id/availability', roomController.checkRoomTypeAvailability);

/**
 * @swagger
 * /api/customer/user/profile:
 *   get:
 *     tags: [User]
 *     summary: Lấy thông tin profile người dùng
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
 *                 user_id:
 *                   type: integer
 *                 full_name:
 *                   type: string
 *                 phone_number:
 *                   type: string
 *                 email:
 *                   type: string
 *       401:
 *         description: Không có quyền truy cập
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/user/profile', authMiddleware, roomController.getUserProfile);

/**
 * @swagger
 * /api/customer/search-rooms:
 *   get:
 *     tags: [Rooms]
 *     summary: Tìm kiếm phòng trống
 *     parameters:
 *       - name: check_in_date
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *       - name: check_out_date
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *       - name: guests
 *         in: query
 *         required: true
 *         schema:
 *           type: integer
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
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       room_type_id:
 *                         type: integer
 *                       type_name:
 *                         type: string
 *                       available_rooms:
 *                         type: integer
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/search-rooms', roomController.searchAvailableRooms);

module.exports = router;