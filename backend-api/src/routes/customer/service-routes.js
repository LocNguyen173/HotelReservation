const express = require('express');
const router = express.Router();
const serviceController = require('../../controllers/customer/service-controller');

// Đặt route getAllServices lên trước route có param
router.get('/allServices', serviceController.getAllServices); // Route này phải đặt trước /:id

// Các route khác
router.get('/', serviceController.getServices);
router.get('/:id', serviceController.getServiceById);

module.exports = router;
