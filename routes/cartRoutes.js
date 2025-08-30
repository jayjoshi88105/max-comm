const express = require("express");
const {
  addToCart,
  removeFromCart,
  getCart,
  clearCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// @desc    Add product to cart
// @route   POST /api/cart
// @access  Private
router.post("/", protect, addToCart);

// @desc    Remove product from cart
// @route   DELETE /api/cart/:productId
// @access  Private
router.delete("/:productId", protect, removeFromCart);

// @desc    Get logged-in user's cart
// @route   GET /api/cart
// @access  Private
router.get("/", protect, getCart);

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
router.delete("/", protect, clearCart);

module.exports = router;
