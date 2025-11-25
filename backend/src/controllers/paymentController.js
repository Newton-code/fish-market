const { Payment, Order } = require('../models');
const BankService = require('../services/bankService');
const MpesaService = require('../services/mpesaService');

const initiatePayment = async (req, res) => {
  try {
    const { orderId, method } = req.body; // method: 'bank' or 'mpesa'

    const order = await Order.findByPk(orderId, {
      include: [{ model: Payment, as: 'payment' }],
    });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (order.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized for this order' });
    }
    if (order.payment) {
      return res.status(400).json({ message: 'Payment already initiated for this order' });
    }

    let paymentResult;
    if (method === 'bank') {
      paymentResult = await BankService.initiatePayment(order.totalPrice, orderId);
    } else if (method === 'mpesa') {
      // Assume phone number from user profile or request body
      const phoneNumber = req.body.phoneNumber; // Required for M-Pesa
      if (!phoneNumber) {
        return res.status(400).json({ message: 'Phone number required for M-Pesa payment' });
      }
      paymentResult = await MpesaService.initiateSTKPush(phoneNumber, order.totalPrice, orderId);
    } else {
      return res.status(400).json({ message: 'Invalid payment method' });
    }

    // Create payment record
    const payment = await Payment.create({
      orderId,
      amount: order.totalPrice,
      method,
      transactionId: paymentResult.transactionId,
      status: 'pending',
    });

    res.json({
      message: 'Payment initiated successfully',
      payment,
      ...paymentResult,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to initiate payment', error: error.message });
  }
};

const processPayment = async (req, res) => {
  try {
    const { transactionId, method } = req.body;

    const payment = await Payment.findOne({ where: { transactionId } });
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    let result;
    if (method === 'bank') {
      result = await BankService.processPayment(transactionId);
    } else if (method === 'mpesa') {
      // For M-Pesa, this would be called from callback, but for demo, simulate
      result = await MpesaService.processCallback({
        transactionId,
        resultCode: Math.random() > 0.1 ? 0 : 1, // Simulate success/failure
        resultDesc: 'Processed',
      });
    } else {
      return res.status(400).json({ message: 'Invalid payment method' });
    }

    payment.status = result.status;
    await payment.save();

    // Update order status if payment successful
    if (result.status === 'success') {
      const order = await Order.findByPk(payment.orderId);
      order.status = 'confirmed';
      await order.save();
    }

    res.json({
      message: 'Payment processed successfully',
      payment,
      result,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to process payment', error: error.message });
  }
};

const getPaymentStatus = async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // For M-Pesa, check status
    if (payment.method === 'mpesa') {
      const statusResult = await MpesaService.checkTransactionStatus(payment.transactionId);
      payment.status = statusResult.status;
      await payment.save();
    }

    res.json({ payment });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get payment status', error: error.message });
  }
};

module.exports = { initiatePayment, processPayment, getPaymentStatus };
