const express = require('express');
const router = express.Router();
const roomController = require('../../controllers/customer/room-customer-controller');

// Thêm route để lấy danh sách loại phòng
router.get('/rooms-by-types', roomController.getRoomsByTypes);

// Route để khách hàng chọn phòng    
router.get('/rooms', roomController.getRoomCustomers);

// Route để xem chi tiết phòng
router.get('/rooms/:room_id', roomController.getRoomDetails);

// Route để xem chi tiết loại phòng
router.get('/room-types/:id', roomController.getRoomTypeDetail);

// Thêm route mới cho kiểm tra availability
router.get('/room-types/:id/availability', roomController.checkRoomTypeAvailability);

module.exports = router;