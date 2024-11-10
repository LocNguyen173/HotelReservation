const express = require('express');
const router = express.Router();
const statController = require('../../controllers/admin/stat-controller');

router.route('/').get(statController.getDashboardStats);

module.exports = router;
