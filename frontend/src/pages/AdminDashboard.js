import React, { useState, useEffect } from "react";
import { FiBarChart2, FiShoppingCart, FiPackage, FiUsers, FiMenu, FiCheckCircle, FiClock, FiTruck } from "react-icons/fi";
import AdminSidebar from "../components/AdminSidebar";
import { getAdminStats } from "../services/statsService";
import { getAllOrders, updateOrderStatus } from "../services/orderService";
import { formatPrice } from "../utils/helpers";
import "../styles/AdminDashboard.css";

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [orderLoading, setOrderLoading] = useState({});

    useEffect(() => {
        fetchStats();
        fetchOrders();
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const response = await getAdminStats();
            const data = response.data || {};
            
            // Set all stats from backend
            setStats({
                totalOrders: data.totalOrders || 0,
                totalProducts: data.totalProducts || 0,
                totalUsers: data.totalUsers || 0,
                totalCustomers: data.totalCustomers || 0,
                totalRevenue: data.totalRevenue || 0,
                conversionRate: parseFloat(data.conversionRate) || 0,
                pendingOrders: data.pendingOrders || 0,
                outOfStockProducts: data.outOfStockProducts || 0,
                ordersByStatus: data.ordersByStatus || []
            });
        } catch (error) {
            console.error("Lỗi khi lấy thống kê:", error);
            // Set default stats on error
            setStats({
                totalOrders: 0,
                totalProducts: 0,
                totalUsers: 0,
                totalCustomers: 0,
                totalRevenue: 0,
                conversionRate: 0,
                pendingOrders: 0,
                outOfStockProducts: 0,
                ordersByStatus: []
            });
        } finally {
            setLoading(false);
        }
    };

    const fetchOrders = async () => {
        try {
            const response = await getAllOrders();
            // Response is the orders array directly
            const allOrders = Array.isArray(response.data) ? response.data : (response.data?.data || []);
            // Sort by newest first and get first 10
            const recentOrders = allOrders
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 10);
            setOrders(recentOrders);
            
            // Update pending orders count from all orders
            const pendingCount = allOrders.filter(order => order.status === 'pending').length;
            setStats(prevStats => ({
                ...prevStats,
                pendingOrders: pendingCount
            }));
        } catch (error) {
            console.error("Lỗi khi lấy đơn hàng:", error);
            setOrders([]);
        }
    };

    const handleUpdateOrderStatus = async (orderId, newStatus) => {
        try {
            setOrderLoading({ ...orderLoading, [orderId]: true });
            await updateOrderStatus(orderId, newStatus);
            // Update local state
            const updatedOrders = orders.map(order =>
                order._id === orderId ? { ...order, status: newStatus } : order
            );
            setOrders(updatedOrders);
            
            // Update pending orders count
            const pendingCount = updatedOrders.filter(order => order.status === 'pending').length;
            setStats(prevStats => ({
                ...prevStats,
                pendingOrders: pendingCount
            }));
        } catch (error) {
            console.error("Lỗi khi cập nhật trạng thái:", error);
        } finally {
            setOrderLoading({ ...orderLoading, [orderId]: false });
        }
    };

    const StatCard = ({ icon: Icon, title, value, color }) => (
        <div className={`stat-card stat-${color}`}>
            <div className="stat-icon">
                <Icon size={32} />
            </div>
            <div className="stat-content">
                <h3>{title}</h3>
                <p>{value}</p>
            </div>
        </div>
    );

    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: { label: "Đang Chờ", color: "warning", icon: FiClock },
            confirmed: { label: "Đã Xác Nhận", color: "info", icon: FiCheckCircle },
            shipped: { label: "Đang Giao", color: "primary", icon: FiTruck },
            delivered: { label: "Đã Giao", color: "success", icon: FiCheckCircle },
            cancelled: { label: "Đã Hủy", color: "danger", icon: FiCheckCircle }
        };
        const config = statusConfig[status] || statusConfig.pending;
        const Icon = config.icon;
        return (
            <div className={`status-badge status-${config.color}`}>
                <Icon size={16} />
                <span>{config.label}</span>
            </div>
        );
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString("vi-VN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const getPaymentMethodLabel = (method) => {
        switch (method) {
            case "cod":
                return "🚚 Thanh Toán Khi Giao";
            case "bank_transfer":
                return "🏦 Chuyển Khoản";
            default:
                return "❓ Không xác định";
        }
    };

    return (
        <div className="admin-dashboard-wrapper">
            <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

            <div className="admin-dashboard">
                <div className="admin-header">
                    <button
                        className="menu-toggle"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <FiMenu size={24} />
                    </button>
                    <h1>📊 Dashboard Quản Lý</h1>
                </div>

                {loading ? (
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Đang tải dữ liệu...</p>
                    </div>
                ) : (
                    <div className="dashboard-content">
                        {/* Statistics Grid */}
                        <div className="stats-grid">
                            <StatCard
                                icon={FiShoppingCart}
                                title="Tổng Đơn Hàng"
                                value={stats?.totalOrders || 0}
                                color="blue"
                            />
                            <StatCard
                                icon={FiPackage}
                                title="Tổng Sản Phẩm"
                                value={stats?.totalProducts || 0}
                                color="purple"
                            />
                            <StatCard
                                icon={FiUsers}
                                title="Tổng Người Dùng"
                                value={stats?.totalUsers || 0}
                                color="green"
                            />
                            <StatCard
                                icon={FiBarChart2}
                                title="Doanh Thu"
                                value={formatPrice(stats?.totalRevenue || 0)}
                                color="orange"
                            />
                        </div>

                        {/* Analysis Section */}
                        <div className="dashboard-grid">
                            <div className="dashboard-card full-width">
                                <h2>📈 Phân Tích</h2>
                                <div className="analysis-grid">
                                    <div className="analysis-item">
                                        <span>Đơn Hàng Chưa Xử Lý:</span>
                                        <strong>{stats?.pendingOrders || 0}</strong>
                                    </div>
                                    <div className="analysis-item">
                                        <span>Sản Phẩm Hết Hàng:</span>
                                        <strong>{stats?.outOfStockProducts || 0}</strong>
                                    </div>
                                    <div className="analysis-item">
                                        <span>Tổng Khách Hàng:</span>
                                        <strong>{stats?.totalCustomers || 0}</strong>
                                    </div>
                                    <div className="analysis-item">
                                        <span>Doanh Thu:</span>
                                        <strong>{formatPrice(stats?.totalRevenue || 0)}</strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Orders List */}
                        <div className="dashboard-grid">
                            <div className="dashboard-card full-width orders-section">
                                <h2>📋 Danh Sách Đơn Hàng</h2>
                                {orders.length > 0 ? (
                                    <div className="orders-table-container">
                                        <table className="orders-table">
                                            <thead>
                                                <tr>
                                                    <th>Khách Hàng</th>
                                                    <th>Các sản phẩm</th>
                                                    <th>Địa Chỉ</th>
                                                    <th>Giá</th>
                                                    <th>Phương Thức Thanh Toán</th>
                                                    <th>Trạng Thái</th>
                                                    <th>Ngày Đặt</th>
                                                    <th>Hành Động</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {orders.map((order) => (
                                                    <tr key={order._id} className={`order-row status-${order.status}`}>
                                                        <td>
                                                            <div className="customer-info">
                                                                <span className="name">{order.customerName}</span>
                                                                <span className="phone">{order.phone}</span>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="items-list">
                                                                {order.items?.slice(0, 2).map((item, idx) => (
                                                                    <span key={idx}>{item.name} ({item.quantity}x)</span>
                                                                ))}
                                                                {order.items?.length > 2 && (
                                                                    <span>+{order.items.length - 2} sản phẩm khác</span>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="address">{order.address}</td>
                                                        <td className="price">{formatPrice(order.totalPrice)}</td>
                                                        <td className="payment-method">{getPaymentMethodLabel(order.paymentMethod)}</td>
                                                        <td>{getStatusBadge(order.status)}</td>
                                                        <td className="date">{formatDate(order.createdAt)}</td>
                                                        <td className="actions">
                                                            <select
                                                                value={order.status}
                                                                onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                                                                disabled={orderLoading[order._id]}
                                                                className="status-select"
                                                            >
                                                                <option value="pending">Đang Chờ</option>
                                                                <option value="confirmed">Đã Xác Nhận</option>
                                                                <option value="shipped">Đang Giao</option>
                                                                <option value="delivered">Đã Giao</option>
                                                                <option value="cancelled">Hủy</option>
                                                            </select>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className="empty-orders">
                                        <p>Không có đơn hàng nào</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Last Refresh */}
                        <div className="dashboard-footer">
                            <p>
                                ⏰ Dữ liệu được cập nhật lần cuối lúc{" "}
                                {new Date().toLocaleTimeString("vi-VN")}
                            </p>
                            <button
                                className="refresh-btn"
                                onClick={() => {
                                    fetchStats();
                                    fetchOrders();
                                }}
                                disabled={loading}
                            >
                                🔄 Làm mới
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
