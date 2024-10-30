const express = require('express');
const router = express.Router();
const roomCustomerController = require('../../controllers/customer/room-customer-controller');



//Route de khach hang chon phong    
router.get('/rooms', roomCustomerController.getRoomCustomers);
//Route de xem chi tiet phong
router.get('/rooms/:room_id', roomCustomerController.getRoomDetails);


module.exports = router;