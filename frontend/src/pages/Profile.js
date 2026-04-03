import React, { useState, useEffect, useContext } from "react";
import { FiUser, FiMail, FiPhone, FiMapPin, FiPackage, FiCalendar, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getUserOrders } from "../services/orderService";
import { formatPrice } from "../utils/helpers";
import "../styles/Profile.css";

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        fetchOrders();
    }, [user, navigate]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await getUserOrders();
            setOrders(response.data);
        } catch (error) {
            console.error("Lỗi khi lấy đơn hàng:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        if (window.confirm("Bạn có chắc chắn muốn đăng xuất?")) {
            logout();
            navigate("/");
        }
    };

    if (!user) {
        return <div>Đang tải...</div>;
    }

    const getStatusColor = (status) => {
        const colors = {
            pending: '#ffd93d',
            confirmed: '#5dade2',
            shipped: '#f39c12',
            delivered: '#51cf66',
            cancelled: '#ff6b6b'
        };
        return colors[status] || '#999';
    };

    return (
        <div className="profile">
            <div className="profile-container">
                {/* User Info Card */}
                <div className="profile-card user-info-card">
                    <div className="card-header">
                        <h2>👤 Tài Khoản Của Tôi</h2>
                    </div>
                    <div className="user-details">
                        <div className="detail-item">
                            <FiUser size={20} className="icon" />
                            <div>
                                <label>Tên Người Dùng</label>
                                <p>{user.username}</p>
                            </div>
                        </div>
                        <div className="detail-item">
                            <FiMail size={20} className="icon" />
                            <div>
                                <label>Email</label>
                                <p>{user.email}</p>
                            </div>
                        </div>
                        <div className="detail-item">
                            <span className="role-badge">#{user.role?.toUpperCase() || 'USER'}</span>
                            <div>
                                <label>Loại Tài Khoản</label>
                                <p>{user.role === 'admin' ? '👨‍💼 Quản Trị Viên' : '👤 Người Dùng Thường'}</p>
                            </div>
                        </div>
                        <button className="btn logout-btn" onClick={handleLogout}>
                            <FiLogOut size={18} style={{ marginRight: '0.5rem' }} />
                            Đăng Xuất
                        </button>
                    </div>
                </div>

                {/* Order History */}
                <div className="profile-card orders-card">
                    <div className="card-header">
                        <h2>📦 Đơn Hàng Của Tôi</h2>
                        <span className="order-count">{orders.length} Đơn hàng</span>
                    </div>

                    {loading ? (
                        <p className="loading-text">⏳ Đang tải đơn hàng...</p>
                    ) : orders.length === 0 ? (
                        <p className="no-orders-text">Bạn chưa đặt bất kỳ đơn hàng nào. Hãy bắt đầu mua sắm!</p>
                    ) : (
                        <div className="orders-list">
                            {orders.map((order) => (
                                <div key={order._id} className="order-row">
                                    <div className="order-header-row">
                                        <div className="order-id">
                                            <FiPackage size={18} style={{ marginRight: '0.5rem' }} />
                                            Đơn Hàng #{order._id.slice(-8).toUpperCase()}
                                        </div>
                                        <div className="order-date">
                                            <FiCalendar size={16} style={{ marginRight: '0.5rem' }} />
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </div>
                                        <div 
                                            className="status-badge"
                                            style={{ backgroundColor: getStatusColor(order.status) }}
                                        >
                                            {order.status.toUpperCase()}
                                        </div>
                                    </div>

                                    <div className="order-details-row">
                                        <div className="items-summary">
                                            <strong>Sản Phẩm:</strong> {order.items.length} sẳn phẩm
                                        </div>
                                        <div className="order-amount">
                                            <strong>Tổng:</strong> {formatPrice(order.totalPrice)}
                                        </div>
                                    </div>

                                    <div className="order-customer-row">
                                        <div className="customer-info">
                                            <FiPhone size={14} style={{ marginRight: '0.5rem' }} />
                                            {order.phone}
                                        </div>
                                        <div className="customer-info">
                                            <FiMapPin size={14} style={{ marginRight: '0.5rem' }} />
                                            {order.address}
                                        </div>
                                    </div>

                                    <div className="items-list-small">
                                        {order.items.slice(0, 2).map((item, idx) => (
                                            <span key={idx} className="item-badge">
                                                {item.name} x{item.quantity}
                                            </span>
                                        ))}
                                        {order.items.length > 2 && (
                                            <span className="item-badge more">
                                                +{order.items.length - 2} cái khác
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
