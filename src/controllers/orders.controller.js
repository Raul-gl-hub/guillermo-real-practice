const ordersMemory = require("../db/orders.memory");

const listOrders = async (req, res) => {
  try {
    const orders = ordersMemory.getOrders();

    return res.status(200).json({
      success: true,
      message: "Orders retrieved successfully",
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    console.error("Error listing orders:", error.message);

    return res.status(500).json({
      success: false,
      message: "Error listing orders",
      error: error.message,
    });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = ordersMemory.getOrderByShopifyId(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order retrieved successfully",
      data: order,
    });
  } catch (error) {
    console.error("Error getting order by id:", error.message);

    return res.status(500).json({
      success: false,
      message: "Error getting order by id",
      error: error.message,
    });
  }
};

const getOrderSummaryById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = ordersMemory.getOrderByShopifyId(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    const summary = {
      shopify_id: order.shopify_id,
      order_name: order.order_name,
      customer_name: order.customer_name,
      total_price: order.total_price,
      currency: order.currency,
      items_count: order.items_count,
      received_at: order.received_at,
    };

    return res.status(200).json({
      success: true,
      message: "Order summary retrieved successfully",
      data: summary,
    });
  } catch (error) {
    console.error("Error getting order summary:", error.message);

    return res.status(500).json({
      success: false,
      message: "Error getting order summary",
      error: error.message,
    });
  }
};

module.exports = {
  listOrders,
  getOrderById,
  getOrderSummaryById,
};