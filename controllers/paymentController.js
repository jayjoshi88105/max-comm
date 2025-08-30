const Payment = require("../models/Payment");
const Order = require("../models/Order");

// Initiate Payment
exports.initiatePayment = async (req, res) => {
  try {
    const { orderId, amount, paymentMethod } = req.body;

    // Validate order exists
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    // Create Payment
    const payment = await Payment.create({
      order: orderId,
      amount,
      paymentMethod,
      status: "Pending",
    });

    res.status(201).json({ success: true, data: payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Confirm Payment
exports.confirmPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { status, transactionId } = req.body;

    const payment = await Payment.findById(paymentId);
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });

    payment.status = status;
    payment.transactionId = transactionId;
    await payment.save();

    // Update Order status if payment completed
    if (status === "Completed") {
      const order = await Order.findById(payment.order);
      if (order) {
        order.status = "Processing";
        await order.save();
      }
    }

    res.status(200).json({ success: true, data: payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Payment Status
exports.getPaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findById(paymentId).populate("order", "status totalAmount");
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });

    res.status(200).json({ success: true, data: payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
