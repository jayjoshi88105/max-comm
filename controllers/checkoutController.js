// controllers/checkoutController.js
const Order = require("../models/Order");
const Payment = require("../models/Payment");
const Cart = require("../models/Cart");

exports.checkout = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. Find user cart
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2. Calculate total
    let totalAmount = 0;
    cart.items.forEach((item) => {
      totalAmount += item.product.price * item.quantity;
    });

    // 3. Create Payment (Pending)
    const payment = new Payment({
      user: userId,
      order: null, // will update after order is created
      amount: totalAmount,
      status: "Pending",
      method: "UPI", // or "Card", etc. (can be dynamic)
    });
    await payment.save();

    // 4. Create Order (Pending) with reference to Payment
    const order = new Order({
      user: userId,
      items: cart.items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      })),
      totalAmount,
      status: "Pending",
      payment: payment._id, // link payment
    });
    await order.save();

    // 5. Update Payment with Order reference
    payment.order = order._id;
    await payment.save();

    // 6. Empty cart after successful order creation
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Checkout successful. Order and Payment created.",
      order,
      payment,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ message: "Checkout failed", error: error.message });
  }
};
