const express = require('express');
const router = express.Router();
const roomCustomerController = require('../../controllers/customer/room-customer-controller');

// Thêm route để lấy danh sách loại phòng
router.get('/rooms-by-types', roomCustomerController.getRoomsByTypes);

// Route để khách hàng chọn phòng    
router.get('/rooms', roomCustomerController.getRoomCustomers);

// Route để xem chi tiết phòng
router.get('/rooms/:room_id', roomCustomerController.getRoomDetails);

// Route để xem chi tiết loại phòng
router.get('/room-types/:id', roomCustomerController.getRoomTypeDetail);

module.exports = router;