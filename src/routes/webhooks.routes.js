const express = require("express");
const webhooksController = require("../controllers/webhooks.controller");

const router = express.Router();

router.post("/orders-create", webhooksController.handleOrderCreated);

module.exports = router;
