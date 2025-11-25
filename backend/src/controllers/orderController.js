const { Order, Listing, User, Payment } = require('../models');

const createOrder = async (req, res) => {
  try {
    const { listingId, quantity } = req.body;
    const listing = await Listing.findByPk(listingId);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    if (listing.status !== 'available') {
      return res.status(400).json({ message: 'Listing is not available' });
    }

    const totalPrice = listing.price * quantity;

    const order = await Order.create({
      userId: req.user.id,
      listingId,
      quantity,
      totalPrice,
      status: 'pending',
    });

    // Optionally mark listing as sold if it's a single item, but for now keep available

    res.status(201).json({
      message: 'Order created successfully',
      order,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create order', error: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Listing, as: 'listing', include: [{ model: User, as: 'seller', attributes: ['id', 'name'] }] },
        { model: Payment, as: 'payment' },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get orders', error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id, {
      include: [{ model: Listing, as: 'listing' }],
    });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Only seller can update status
    if (order.listing.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this order' });
    }

    order.status = status;
    await order.save();

    res.json({
      message: 'Order status updated successfully',
      order,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update order status', error: error.message });
  }
};

module.exports = { createOrder, getOrders, updateOrderStatus };
