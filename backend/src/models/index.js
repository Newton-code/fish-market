const { sequelize } = require('../config/database');
const User = require('./userModel');
const Listing = require('./listingModel');
const Order = require('./orderModel');
const Payment = require('./paymentModel');

// Define associations
User.hasMany(Listing, { foreignKey: 'userId', as: 'listings' });
Listing.belongsTo(User, { foreignKey: 'userId', as: 'seller' });

User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'buyer' });

Listing.hasMany(Order, { foreignKey: 'listingId', as: 'orders' });
Order.belongsTo(Listing, { foreignKey: 'listingId', as: 'listing' });

Order.hasOne(Payment, { foreignKey: 'orderId', as: 'payment' });
Payment.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Sync database (for development; in production, use migrations)
const syncDB = async () => {
  try {
    await sequelize.sync({ alter: true }); // Use alter for development; force: true to drop and recreate
    console.log('Database synced successfully.');
  } catch (error) {
    console.error('Error syncing database:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Listing,
  Order,
  Payment,
  syncDB,
};
