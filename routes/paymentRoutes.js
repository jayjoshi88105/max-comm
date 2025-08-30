const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");
const { protect } = require("../middleware/authMiddleware");

// Initiate Payment
router.post("/initiate", protect, paymentController.initiatePayment);

// Confirm Payment
router.post("/confirm/:paymentId", protect, paymentController.confirmPayment);

// Get Payment Status
router.get("/status/:paymentId", protect, paymentController.getPaymentStatus);

module.exports = router;
