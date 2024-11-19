const express = require("express");
const router = express.Router();
const userController = require("../../controllers/account/user-controller");
const {
  authMiddleware,
  adminAuthMiddleware,
} = require("../../middleware/auth");
const multer = require("multer");
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // giới hạn 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Chỉ chấp nhận file ảnh"), false);
    }
  },
});

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     tags: [User/Auth]
 *     summary: Đăng nhập người dùng
 *     description: Đăng nhập người dùng
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone_number
 *               - password
 *             properties:
 *               phone_number:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Đăng nhập thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                     user:
 *                       type: object
 *       401:
 *         description: Thông tin đăng nhập không hợp lệ
 *       500:
 *         description: Lỗi server
 */
router.post("/login", userController.login);

/**
 * @swagger
 * /api/users/create:
 *   post:
 *     tags: [User/Auth]
 *     summary: Tạo người dùng mới
 *     description: Tạo người dùng mới
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone_number
 *               - password
 *               - role_type
 *             properties:
 *               full_name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone_number:
 *                 type: string
 *               password:
 *                 type: string
 *               role_type:
 *                 type: string
 *                 enum: [Admin, Customer]
 *               address:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tạo người dùng thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     full_name:
 *                       type: string
 *                     email:
 *                       type: string
 *                     phone_number:
 *                       type: string
 *                     role_type:
 *                       type: string
 *       400:
 *         description: Dữ liệu không hợp lệ
 *       409:
 *         description: Số điện thoại đã tồn tại
 *       500:
 *         description: Lỗi server
 */
router.post("/create", userController.createUser);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     tags: [User/Auth]
 *     summary: Lấy thông tin người dùng theo ID
 *     description: Lấy thông tin người dùng theo ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     full_name:
 *                       type: string
 *                     email:
 *                       type: string
 *                     phone_number:
 *                       type: string
 *                     role_type:
 *                       type: string
 *       404:
 *         description: Không tìm thấy người dùng
 *       500:
 *         description: Lỗi server
 */
router.get("/:id", userController.getUserById);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     tags: [User/Auth]
 *     summary: Cập nhật thông tin người dùng
 *     description: Cập nhật thông tin người dùng
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone_number:
 *                 type: string
 *               email:
 *                 type: string
 *               full_name:
 *                 type: string
 *               address:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     full_name:
 *                       type: string
 *                     email:
 *                       type: string
 *                     phone_number:
 *                       type: string
 *                     address:
 *                       type: string
 */
router.put("/:id", userController.updateUserById);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     tags: [User/Auth]
 *     summary: Xóa người dùng theo ID
 *     description: Xóa người dùng theo ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Xóa người dùng thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Xóa người dùng thành công
 */
router.delete("/:id", userController.deleteUserById);

/**
 * @swagger
 * /api/users/{id}/avatar:
 *   put:
 *     tags: [User/Auth]
 *     summary: Cập nhật avatar người dùng
 *     description: Cập nhật avatar người dùng
 *     parameters:
 *       - name: id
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
 *               - avatar
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Cập nhật avatar thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Cập nhật avatar thành công
 *                 data:
 *                   type: object
 *                   properties:
 *                     avatar_url:
 *                       type: string
 *                       example: https://example.com/avatars/user123.jpg
 */
router.put(
  "/:id/avatar",
  upload.single("avatar"),
  userController.updateUserAvatar
);

/**
 * @swagger
 * /api/users:
 *   get:
 *     tags: [User/Auth]
 *     summary: Lấy danh sách tất cả người dùng
 *     description: Lấy danh sách tất cả người dùng (yêu cầu xác thực)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       full_name:
 *                         type: string
 *                       email:
 *                         type: string
 *                       phone_number:
 *                         type: string
 *                       role_type:
 *                         type: string
 *       401:
 *         description: Không có quyền truy cập
 *       500:
 *         description: Lỗi server
 */
router.get("/", authMiddleware, userController.getAllUsers);

router.get("/admin/", adminAuthMiddleware, userController.getAllUsers);

module.exports = router;
