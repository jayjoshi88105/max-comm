const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createOrderFromCart,
  getUserOrders,
  getOrderById,
  payOrder,
  getMyOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const router = express.Router();

// Create order (from cart)
router.post("/", protect, createOrderFromCart);

// Get all orders (Admin)
router.get("/", protect, getUserOrders);

// Get specific order by ID
router.get("/:id", protect, getOrderById);

// Pay for order
router.put("/:id/pay", protect, payOrder);

// Get logged-in user orders
router.get("/my/orders", protect, getMyOrders);

// Update order status (Admin only)
router.put("/:id/status", protect, updateOrderStatus);

module.exports = router;
