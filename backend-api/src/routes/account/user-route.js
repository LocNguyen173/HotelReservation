const express = require('express');
const router = express.Router();
const userController = require('../../controllers/account/user-controller');
const { authMiddleware, adminAuthMiddleware } = require('../../middleware/auth');
const multer = require('multer');
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // giới hạn 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Chỉ chấp nhận file ảnh'), false);
    }
  }
});

router.post('/login', userController.login);
router.post('/create', userController.createUser);

router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUserById);
router.delete('/:id', userController.deleteUserById);
router.put('/:id/avatar', upload.single('avatar'), userController.updateUserAvatar);

// Các route cần xác thực
router.get('/', authMiddleware, userController.getAllUsers);

// Route chỉ cho admin (nếu cần)
router.get('/admin/', adminAuthMiddleware, userController.getAllUsers);

module.exports = router;
