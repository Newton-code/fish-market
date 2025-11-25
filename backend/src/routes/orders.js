const express = require('express');
const { createOrder, getOrders, updateOrderStatus } = require('../controllers/orderController');
const { authenticateToken, authorizeSeller } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', authenticateToken, createOrder);
router.get('/', authenticateToken, getOrders);
router.put('/:id/status', authenticateToken, authorizeSeller, updateOrderStatus);

module.exports = router;
