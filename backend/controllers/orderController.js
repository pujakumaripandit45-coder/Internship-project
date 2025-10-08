const Dish = require('../models/dishModel');
const Order = require('../models/orderModel');

// Get all dishes
const getDishes = async (req, res) => {
  try {
    const dishes = await Dish.find({ isAvailable: true }).sort({ category: 1, name: 1 });
    res.json({
      success: true,
      data: dishes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dishes',
      error: error.message
    });
  }
};

// Create new order
const createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, items, totalAmount } = req.body;

    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !items || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Validate items array
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item'
      });
    }

    // Create order
    const order = new Order({
      customerName,
      customerEmail,
      customerPhone,
      items,
      totalAmount
    });

    const savedOrder = await order.save();
    
    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: savedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message
    });
  }
};

// Get all orders (for admin)
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.dish', 'name price image')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.dish', 'name price image');
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching order',
      error: error.message
    });
  }
};

// Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('items.dish', 'name price image');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating order status',
      error: error.message
    });
  }
};

module.exports = {
  getDishes,
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus
};
