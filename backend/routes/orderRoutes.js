const express = require('express');
const router = express.Router();
const {
  getDishes,
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus
} = require('../controllers/orderController');

// Public routes
router.get('/dishes', getDishes);
router.post('/orders', createOrder);

// Admin routes (in a real app, these would be protected)
router.get('/orders', getOrders);
router.get('/orders/:id', getOrderById);
router.put('/orders/:id/status', updateOrderStatus);

module.exports = router;
