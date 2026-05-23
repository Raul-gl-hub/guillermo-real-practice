const express = require("express");
const ordersController = require("../controllers/orders.controller");

const router = express.Router();

router.get("/", ordersController.listOrders);
router.get("/:id/summary", ordersController.getOrderSummaryById);
router.get("/:id", ordersController.getOrderById);

module.exports = router;