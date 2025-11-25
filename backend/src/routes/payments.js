const express = require('express');
const { initiatePayment, processPayment, getPaymentStatus } = require('../controllers/paymentController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/initiate', authenticateToken, initiatePayment);
router.post('/process', processPayment); // Webhook-like, no auth for simplicity
router.get('/:id/status', authenticateToken, getPaymentStatus);

module.exports = router;
