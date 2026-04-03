import React, { useState, useEffect } from "react";
import { FiPackage, FiClock } from "react-icons/fi";
import { getUserOrders } from "../services/orderService";
import { formatPrice } from "../utils/helpers";
import "../styles/Orders.css";

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await getUserOrders();
            setOrders(response.data);
        } catch (error) {
            console.error("Lỗi khi lấy đơn hàng:", error);
            alert("Lỗi khi lấy đơn hàng");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Đang tải đơn hàng...</div>;
    }

    if (orders.length === 0) {
        return (
            <div className="orders">
                <h1><FiPackage size={24} style={{ marginRight: '0.5rem' }} />Đơn Hàng Của Tôi</h1>
                <p className="no-orders">🚭 Bạn chưa có đơn hàng nào. Hãy bắt đầu mua sắm ngay!</p>
            </div>
        );
    }

    return (
        <div className="orders">
            <h1><FiPackage size={24} style={{ marginRight: '0.5rem' }} />Đơn Hàng Của Tôi</h1>

            <div className="orders-container">
                {orders.map((order) => (
                    <div key={order._id} className="order-card">
                        <div className="order-header">
                            <h3>🎃 Mã Đơn Hàng: {order._id}</h3>
                            <span className={`status ${order.status}`}>{order.status}</span>
                        </div>

                        <div className="order-date">
                            <FiClock size={16} style={{ marginRight: '0.5rem' }} />
                            Ngày Đặt: {new Date(order.createdAt).toLocaleDateString()}
                        </div>

                        <div className="order-items">
                            <h4>📦 Sản Phẩm:</h4>
                            {order.items.map((item, index) => (
                                <div key={index} className="order-item">
                                    <span>{item.name}</span>
                                    <span>x{item.quantity}</span>
                                    <span>{formatPrice(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="order-customer">
                            <p><strong>👤 Khách Hàng:</strong> {order.customerName}</p>
                            <p><strong>📂 Điện Thoại:</strong> {order.phone}</p>
                            <p><strong>📑 Địa Chỉ:</strong> {order.address}</p>
                            <p><strong>💳 Phương Thức Thanh Toán:</strong> {order.paymentMethod === 'cod' ? '🚚 Thanh Toán Khi Giao Hàng' : '🏦 Chuyển Khoản Ngân Hàng'}</p>
                        </div>

                        <div className="order-total">
                            <h4>💰 Tổng Tiền: {formatPrice(order.totalPrice)}</h4>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
