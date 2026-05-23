const ordersMemory = require("../db/orders.memory");

const processCreatedOrder = async (shopifyOrder) => {
  if (!shopifyOrder || !shopifyOrder.id) {
    throw new Error("Missing Shopify order id");
  }

  const normalizedOrder = {
    shopify_id: shopifyOrder.id,
    order_name: shopifyOrder.name || null,
    email: shopifyOrder.email || null,
    total_price: shopifyOrder.total_price || "0.00",
    currency: shopifyOrder.currency || "USD",
    customer_name: getCustomerName(shopifyOrder.customer),
    // BUG INTENCIONAL:
    // Esta línea falla si line_items no viene en el payload.
    items_count: shopifyOrder.line_items.length,
    raw_payload: shopifyOrder,
    received_at: new Date().toISOString(),
  };

  ordersMemory.saveOrder(normalizedOrder);

  return normalizedOrder;
};

const getCustomerName = (customer) => {
  if (!customer) {
    return "Unknown customer";
  }

  const firstName = customer.first_name || "";
  const lastName = customer.last_name || "";
  const fullName = `${firstName} ${lastName}`.trim();

  return fullName || "Unknown customer";
};

module.exports = {
  processCreatedOrder,
};
