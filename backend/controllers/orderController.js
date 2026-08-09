const Order = require("../models/Order");

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const {
      items,
      customerName,
      email,
      phone,
      address,
      city,
      pincode,
      totalAmount,
    } = req.body;

    if (items && items.length === 0) {
      return res.status(400).json({ message: "No order items" });
    } else {
      const order = new Order({
        user: req.user._id,
        items,
        customerName,
        email,
        phone,
        address,
        city,
        pincode,
        totalAmount,
      });

      const createdOrder = await order.save();

      res.status(201).json(createdOrder);
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { createOrder, getMyOrders };
