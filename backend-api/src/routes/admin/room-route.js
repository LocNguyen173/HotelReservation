const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });
const roomController = require('../../controllers/admin/room-controller');
const { adminAuthMiddleware } = require('../../middleware/auth');

// Áp dụng middleware xác thực admin cho tất cả các route
router.use(adminAuthMiddleware);

// Các route liên quan đến phòng
router.route('/')
  .get(roomController.getAllRooms)
  .post(upload.array('images', 5), roomController.createRoom);

router.route('/:room_id')
  .get(roomController.getRoomById)
  .put(upload.array('images'), roomController.updateRoom)
  .delete(roomController.deleteRoom);

// Route tìm kiếm phòng
router.get('/search', roomController.searchRooms);

// Route kiểm tra tình trạng sẵn có của phòng
router.get('/availability', roomController.checkRoomAvailability);

// Các route liên quan đến loại phòng và tiện nghi
router.get('/not-id/room-types', roomController.getRoomTypes);
router.post('/not-id/room-types', roomController.createRoomType);
router.route('/room-types/:room_type_id')
  .get(roomController.getRoomTypeById)
  .put(roomController.updateRoomType)
  .delete(roomController.deleteRoomType);

router.get('/not-id/amenities', roomController.getAmenities);

// Các route liên quan đến bảo trì
router.route('/:room_id/maintenance')
  .get(roomController.getMaintenanceLogs)
  .post(roomController.addMaintenanceLog);

module.exports = router;
