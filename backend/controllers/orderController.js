const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");
const { sendOrderConfirmation } = require("../utils/emailService");

// Create order
exports.createOrder = async (req, res) => {
    try {
        const { items, customerName, phone, address, paymentMethod } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "Order must have items" });
        }

        if (!customerName || !phone || !address) {
            return res.status(400).json({ message: "Customer info is required" });
        }

        if (!paymentMethod || !["cod", "bank_transfer"].includes(paymentMethod)) {
            return res.status(400).json({ message: "Payment method is required (cod or bank_transfer)" });
        }

        let totalPrice = 0;
        const orderItems = [];

        for (let item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ message: `Product ${item.productId} not found` });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
            }

            totalPrice += product.price * item.quantity;
            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            });

            // Decrease stock
            product.stock -= item.quantity;
            await product.save();
        }

        const order = new Order({
            userId: req.userId,
            items: orderItems,
            totalPrice,
            customerName,
            phone,
            address,
            paymentMethod
        });

        const savedOrder = await order.save();

        // Send order confirmation email
        const user = await User.findById(req.userId);
        if (user && user.email) {
            await sendOrderConfirmation(user.email, customerName, {
                orderId: savedOrder._id,
                items: orderItems,
                status: savedOrder.status,
                phone,
                address
            });
        }

        res.status(201).json(savedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all orders (Admin only)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("userId", "username email").sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update order status (Admin only)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        order.status = status;
        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get order by id
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate("items.productId");
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Check if user is the order owner or admin
        if (order.userId.toString() !== req.userId && req.userRole !== "admin") {
            return res.status(403).json({ message: "Access denied" });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get admin statistics (revenue)
exports.getAdminStats = async (req, res) => {
    try {
        // Tính tổng doanh thu từ tất cả các đơn hàng
        const stats = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalPrice" },
                    totalOrders: { $sum: 1 },
                    totalItems: { $sum: { $size: "$items" } }
                }
            }
        ]);

        const totalOrders = stats[0]?.totalOrders || 0;

        // Lấy tổng số sản phẩm
        const totalProducts = await Product.countDocuments();

        // Lấy tổng số người dùng
        const totalUsers = await User.countDocuments();

        // Lấy sản phẩm hết hàng
        const outOfStockProducts = await Product.countDocuments({ stock: 0 });

        // Lấy đơn hàng chưa xử lý
        const pendingOrders = await Order.countDocuments({ status: { $ne: "completed" } });

        // Tính tỷ lệ chuyển đổi (orders / users)
        const conversionRate = totalUsers > 0 ? (totalOrders / totalUsers) * 100 : 0;
        
        // Tổng khách hàng (distinct users trong orders)
        const totalCustomers = await Order.distinct("userId").then(ids => ids.length);

        // Thống kê theo trạng thái đơn hàng
        const ordersByStatus = await Order.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 },
                    revenue: { $sum: "$totalPrice" }
                }
            }
        ]);

        const result = {
            totalRevenue: stats[0]?.totalRevenue || 0,
            totalOrders,
            totalItems: stats[0]?.totalItems || 0,
            totalProducts,
            totalUsers,
            totalCustomers,
            outOfStockProducts,
            pendingOrders,
            conversionRate: conversionRate.toFixed(2),
            ordersByStatus
        };

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
