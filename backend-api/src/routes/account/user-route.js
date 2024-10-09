const express = require('express');
const router = express.Router();
const userController = require('../../controllers/account/user-controller');
const { authMiddleware, adminAuthMiddleware } = require('../../middleware/auth');

router.post('/login', userController.login);
router.post('/create', userController.createUser);

// Các route cần xác thực
router.get('/', authMiddleware, userController.getAllUsers);

// Route chỉ cho admin (nếu cần)
// router.get('/admin', adminAuthMiddleware, userController.someAdminOnlyFunction);

module.exports = router;
