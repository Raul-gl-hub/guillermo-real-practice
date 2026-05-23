const ordersService = require("../services/orders.service");

const handleOrderCreated = async (req, res) => {
  try {
    const result = await ordersService.processCreatedOrder(req.body);

    return res.status(200).json({
      success: true,
      message: "Order processed successfully",
      data: result,
    });
  } catch (error) {
    console.error("Webhook error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Error processing order",
      error: error.message,
    });
  }
};

module.exports = {
  handleOrderCreated,
};
