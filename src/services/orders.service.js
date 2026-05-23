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
    items_count: getItemsCount(shopifyOrder.line_items),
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

const getItemsCount = (lineItems) => {
  if (!Array.isArray(lineItems)) {
    return 0;
  }

  return lineItems.length;
};

module.exports = {
  processCreatedOrder,
};