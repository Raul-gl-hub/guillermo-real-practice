const orders = [];

const saveOrder = (order) => {
  orders.push(order);
};

const getOrders = () => {
  return orders;
};

const getOrderByShopifyId = (shopifyId) => {
  return orders.find((order) => String(order.shopify_id) === String(shopifyId));
};

module.exports = {
  saveOrder,
  getOrders,
  getOrderByShopifyId,
};
