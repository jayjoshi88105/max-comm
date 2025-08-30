const Shipping = require("../models/Shipping");
const Order = require("../models/Order");

// Create / Assign Shipping for an Order
exports.createShipping = async (req, res) => {
  try {
    const { orderId, courierService, trackingNumber, estimatedDelivery } = req.body;

    // Validate order exists
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    // Create Shipping
    const shipping = await Shipping.create({
      order: orderId,
      courierService,
      trackingNumber,
      estimatedDelivery,
      status: "Shipped", // when assigned to courier, set as Shipped
    });

    // Update order status to Shipped
    order.status = "Shipped";
    await order.save();

    res.status(201).json({ success: true, data: shipping });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Shipping Status (e.g., Delivered)
exports.updateShippingStatus = async (req, res) => {
  try {
    const { shippingId } = req.params;
    const { status } = req.body;

    const shipping = await Shipping.findById(shippingId);
    if (!shipping) return res.status(404).json({ success: false, message: "Shipping not found" });

    shipping.status = status;
    await shipping.save();

    // Update corresponding order status
    const order = await Order.findById(shipping.order);
    if (order) {
      if (status === "Delivered") order.status = "Delivered";
      await order.save();
    }

    res.status(200).json({ success: true, data: shipping });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Shipping Info by Order ID
exports.getShippingByOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const shipping = await Shipping.findOne({ order: orderId });
    if (!shipping) return res.status(404).json({ success: false, message: "Shipping not found" });

    res.status(200).json({ success: true, data: shipping });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
