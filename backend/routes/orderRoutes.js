const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { auth, adminOnly } = require("../middleware/auth");

// Create order (authenticated users)
router.post("/", auth, orderController.createOrder);

// Get user orders
router.get("/user", auth, orderController.getUserOrders);

// Get admin statistics (admin only)
router.get("/admin/stats", auth, adminOnly, orderController.getAdminStats);

// Get all orders (admin only)
router.get("/", auth, adminOnly, orderController.getAllOrders);

// Get order by id
router.get("/:id", auth, orderController.getOrderById);

// Update order status (admin only)
router.put("/:id", auth, adminOnly, orderController.updateOrderStatus);

module.exports = router;
