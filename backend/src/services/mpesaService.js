const logger = require('../utils/logger');

class MpesaService {
  static async initiateSTKPush(phoneNumber, amount, orderId) {
    try {
      // Mock M-Pesa STK Push initiation
      const transactionId = `MPESA_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      logger.info(`M-Pesa STK Push initiated: Phone ${phoneNumber}, Amount ${amount}, Order ${orderId}, Transaction ${transactionId}`);

      // Simulate STK Push request to Safaricom API
      // In real implementation, use M-Pesa Daraja API

      return {
        transactionId,
        status: 'pending',
        message: 'STK Push sent to your phone. Please enter your PIN to complete payment.',
      };
    } catch (error) {
      logger.error('M-Pesa STK Push initiation failed:', error);
      throw new Error('M-Pesa payment initiation failed');
    }
  }

  static async processCallback(callbackData) {
    try {
      // Mock callback processing from M-Pesa
      const { transactionId, resultCode, resultDesc } = callbackData;

      const status = resultCode === 0 ? 'success' : 'failed';

      logger.info(`M-Pesa callback processed: Transaction ${transactionId}, Status ${status}`);

      return {
        transactionId,
        status,
        resultCode,
        resultDesc,
        processedAt: new Date(),
      };
    } catch (error) {
      logger.error('M-Pesa callback processing failed:', error);
      throw new Error('M-Pesa callback processing failed');
    }
  }

  static async checkTransactionStatus(transactionId) {
    try {
      // Mock transaction status check
      // In real implementation, query M-Pesa API for status

      const statuses = ['success', 'failed', 'pending'];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

      logger.info(`M-Pesa transaction status checked: ${transactionId} - ${randomStatus}`);

      return {
        transactionId,
        status: randomStatus,
        checkedAt: new Date(),
      };
    } catch (error) {
      logger.error('M-Pesa transaction status check failed:', error);
      throw new Error('Transaction status check failed');
    }
  }
}

module.exports = MpesaService;
