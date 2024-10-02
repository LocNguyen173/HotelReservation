const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');

router.get('/', hotelController.getAllHotels);
router.get('/:id', hotelController.getHotelById);
router.post('/', hotelController.createHotel);
router.delete('/:id', hotelController.deleteHotel);
router.delete('/', hotelController.deleteAllHotels);

module.exports = router;
