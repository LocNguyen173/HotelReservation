const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });
const roomController = require('../../controllers/admin/room-controller');
const { adminAuthMiddleware } = require('../../middleware/auth');

// Áp dụng middleware xác thực admin cho tất cả các route
router.use(adminAuthMiddleware);

/**
 * @swagger
 *  /api/admin/rooms:
 *   get:
 *     tags: [Admin/Rooms]
 *     summary: Lấy danh sách tất cả các phòng
 *     description: Trả về danh sách đầy đủ các phòng với thông tin chi tiết
 *     responses:
 *       200:
 *         description: Lấy danh sách phòng thành công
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
 *                   room_type_id:
 *                     type: integer
 *                   status:
 *                     type: string
 *                   type_name:
 *                     type: string
 *                   base_price:
 *                     type: number
 *                   capacity:
 *                     type: integer
 *                   room_images:
 *                     type: array
 *                     items:
 *                       type: string
 *       500:
 *         $ref: '#/components/responses/Error500'
 *   post:
 *     tags: [Admin/Rooms]
 *     summary: Tạo phòng mới
 *     description: Tạo một phòng mới với thông tin và hình ảnh
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - room_number
 *               - room_type_id
 *               - status
 *             properties:
 *               room_number: 
 *                 type: string
 *               room_type_id:
 *                 type: integer
 *               status:
 *                 type: string
 *                 enum: [Available, Occupied, Maintenance]
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Tạo phòng thành công
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.route('/')
  .get(roomController.getAllRooms)
  .post(upload.array('images', 5), roomController.createRoom);

/**
 * @swagger
 * /api/admin/rooms/{room_id}:
 *   get:
 *     tags: [Admin/Rooms]
 *     summary: Lấy thông tin chi tiết phòng
 *     parameters:
 *       - name: room_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lấy thông tin phòng thành công
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 *   put:
 *     tags: [Admin/Rooms]
 *     summary: Cập nhật thông tin phòng
 *     parameters:
 *       - name: room_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - room_number
 *               - room_type_id
 *               - status
 *             properties:
 *               room_number:
 *                 type: string
 *               room_type_id:
 *                 type: integer
 *               status:
 *                 type: string
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       200:
 *         description: Cập nhật phòng thành công
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 *   delete:
 *     tags: [Admin/Rooms]
 *     summary: Xóa phòng
 *     parameters:
 *       - name: room_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success200'
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.route('/:room_id')
  .get(roomController.getRoomById)
  .put(upload.array('images'), roomController.updateRoom)
  .delete(roomController.deleteRoom);


router.get('/search', roomController.searchRooms);

router.get('/availability', roomController.checkRoomAvailability);

/**
 * @swagger
 * /api/admin/rooms/not-id/room-types:
 *   get:
 *     tags: [Admin/Rooms]
 *     summary: Lấy danh sách loại phòng
 *     description: Trả về danh sách tất cả các loại phòng có sẵn
 *     responses:
 *       200:
 *         description: Lấy danh sách loại phòng thành công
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
 *                   capacity:
 *                     type: integer
 *                   description:
 *                     type: string
 *       500:
 *         $ref: '#/components/responses/Error500'
 *   post:
 *     tags: [Admin/Rooms] 
 *     summary: Tạo loại phòng mới
 *     description: Tạo một loại phòng mới với thông tin chi tiết
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type_name
 *               - base_price
 *               - capacity
 *             properties:
 *               type_name:
 *                 type: string
 *               base_price:
 *                 type: number
 *               capacity:
 *                 type: integer
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tạo loại phòng thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 room_type_id:
 *                   type: integer
 *                 type_name:
 *                   type: string
 *                 base_price:
 *                   type: number
 *                 capacity:
 *                   type: integer
 *                 description:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/not-id/room-types', roomController.getRoomTypes);
router.post('/not-id/room-types', roomController.createRoomType);

/**
 * @swagger
 * /api/admin/rooms/room-types/{room_type_id}:
 *   get:
 *     tags: [Admin/Rooms]
 *     summary: Lấy chi tiết loại phòng
 *     description: Lấy thông tin chi tiết của một loại phòng theo ID
 *     parameters:
 *       - name: room_type_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lấy thông tin thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 room_type_id:
 *                   type: integer
 *                 type_name:
 *                   type: string
 *                 base_price:
 *                   type: number
 *                 capacity:
 *                   type: integer
 *                 description:
 *                   type: string
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 *   put:
 *     tags: [Admin/Rooms]
 *     summary: Cập nhật loại phòng
 *     description: Cập nhật thông tin của một loại phòng
 *     parameters:
 *       - name: room_type_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type_name:
 *                 type: string
 *               base_price:
 *                 type: number
 *               capacity:
 *                 type: integer
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 room_type_id:
 *                   type: integer
 *                 type_name:
 *                   type: string
 *                 base_price:
 *                   type: number
 *                 capacity:
 *                   type: integer
 *                 description:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/Error400'
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 *   delete:
 *     tags: [Admin/Rooms]
 *     summary: Xóa loại phòng
 *     description: Xóa một loại phòng theo ID
 *     parameters:
 *       - name: room_type_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.route('/room-types/:room_type_id')
  .get(roomController.getRoomTypeById)
  .put(roomController.updateRoomType)
  .delete(roomController.deleteRoomType);

/**
 * @swagger
 * /api/admin/rooms/not-id/amenities:
 *   get:
 *     tags: [Admin/Rooms]
 *     summary: Lấy danh sách tiện nghi
 *     description: Trả về danh sách tất cả các tiện nghi có sẵn
 *     responses:
 *       200:
 *         description: Lấy danh sách tiện nghi thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 amenities:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       amenity_id:
 *                         type: integer
 *                       name:
 *                         type: string
 *                       description:
 *                         type: string
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/not-id/amenities', roomController.getAmenities);


router.route('/:room_id/maintenance')
  .get(roomController.getMaintenanceLogs)
  .post(roomController.addMaintenanceLog);

module.exports = router;
