const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const shippingController = require("../controllers/shippingController");

// Assign Shipping to Order (Shipped)
router.post("/", protect, shippingController.createShipping);

// Update Shipping Status (Delivered)
router.put("/:shippingId", protect, shippingController.updateShippingStatus);

// Get Shipping Info by Order ID
router.get("/order/:orderId", protect, shippingController.getShippingByOrder);

module.exports = router;
