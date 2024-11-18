const express = require('express');
const router = express.Router();
const serviceController = require('../../controllers/customer/service-controller');

/**
 * @swagger
 * /api/customer/services/allServices:
 *   get:
 *     tags: [Services]
 *     summary: Lấy tất cả dịch vụ
 *     description: Trả về danh sách tất cả các dịch vụ có sẵn
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   service_id:
 *                     type: integer
 *                   service_name:
 *                     type: string
 *                   description:
 *                     type: string
 *                   price:
 *                     type: number
 *                   status:
 *                     type: string
 *                   image_url:
 *                     type: string
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/allServices', serviceController.getAllServices);

/**
 * @swagger
 * /api/customer/services:
 *   get:
 *     tags: [Services]
 *     summary: Lấy danh sách dịch vụ có phân trang
 *     parameters:
 *       - $ref: '#/components/parameters/PageParam'
 *       - $ref: '#/components/parameters/PerPageParam'
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       service_id:
 *                         type: integer
 *                       service_name:
 *                         type: string
 *                       description:
 *                         type: string
 *                       price:
 *                         type: number
 *                       status:
 *                         type: string
 *                       image_url:
 *                         type: string
 *                 pagination:
 *                   $ref: '#/components/schemas/Pagination'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/', serviceController.getServices);

/**
 * @swagger
 * /api/customer/services/{id}:
 *   get:
 *     tags: [Services]
 *     summary: Lấy chi tiết một dịch vụ
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID của dịch vụ
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 service_id:
 *                   type: integer
 *                 service_name:
 *                   type: string
 *                 description:
 *                   type: string
 *                 price:
 *                   type: number
 *                 status:
 *                   type: string
 *                 image_url:
 *                   type: string
 *       404:
 *         $ref: '#/components/responses/Error404'
 *       500:
 *         $ref: '#/components/responses/Error500'
 */
router.get('/:id', serviceController.getServiceById);

module.exports = router;
