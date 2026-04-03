import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart, FiCheck, FiArrowLeft, FiUser, FiPhone, FiMapPin } from "react-icons/fi";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { NotificationContext } from "../context/NotificationContext";
import CartItem from "../components/CartItem";
import BankTransferModal from "../components/BankTransferModal";
import { createOrder } from "../services/orderService";
import { formatPrice } from "../utils/helpers";
import "../styles/Cart.css";

const Cart = () => {
    const { cart, getTotalPrice, clearCart } = useContext(CartContext);
    const { isAuthenticated, user } = useContext(AuthContext);
    const { showNotification } = useContext(NotificationContext);
    const navigate = useNavigate();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [isBankModalOpen, setIsBankModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        customerName: user?.username || "",
        phone: "",
        address: "",
        paymentMethod: "cod"
    });

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        // Open bank transfer modal when selecting bank_transfer
        if (name === "paymentMethod" && value === "bank_transfer") {
            setIsBankModalOpen(true);
        }
    };

    const handleCheckout = async () => {
        if (!isAuthenticated) {
            showNotification("⚠️ Vui lòng đăng nhập để thanh toán", "warning", 3000);
            navigate("/login");
            return;
        }

        if (!formData.customerName || !formData.phone || !formData.address) {
            showNotification("❌ Vui lòng điền đầy đủ các trường bắt buộc", "error", 3000);
            return;
        }

        // Validate stock before checkout
        const outOfStockItems = cart.filter(item => item.quantity > (item.stock || 0));
        if (outOfStockItems.length > 0) {
            const itemNames = outOfStockItems.map(item => `${item.name} (yêu cầu: ${item.quantity}, còn lại: ${item.stock || 0})`).join(", ");
            showNotification("❌ Sản phẩm không đủ hàng: " + itemNames, "error", 4000);
            return;
        }

        try {
            setIsCheckingOut(true);
            const orderData = {
                items: cart.map((item) => ({
                    productId: item._id,
                    quantity: item.quantity
                })),
                customerName: formData.customerName,
                phone: formData.phone,
                address: formData.address,
                paymentMethod: formData.paymentMethod
            };

            const response = await createOrder(orderData);
            showNotification("✅ Đơn hàng đã được tạo thành công!", "success", 3000);
            clearCart();
            navigate("/orders");
        } catch (error) {
            console.error("Lỗi khi tạo đơn hàng:", error);
            const errorMsg = error.response?.data?.message || "Lỗi không xác định";
            showNotification("❌ Lỗi khi tạo đơn hàng: " + errorMsg, "error", 4000);
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (cart.length === 0 && !isCheckingOut) {
        return (
            <div className="cart">
                <h1><FiShoppingCart size={24} style={{ marginRight: '0.5rem' }} />Giỏ Hàng</h1>
                <p className="empty-cart">🛒 Giỏ hàng của bạn trống. Hãy thêm sản phẩm!</p>
                <button className="btn" onClick={() => navigate("/")}>
                    <FiArrowLeft size={18} style={{ marginRight: '0.5rem' }} />
                    Tiếp Tục Mua Sắm
                </button>
            </div>
        );
    }

    return (
        <div className="cart">
            <h1><FiShoppingCart size={24} style={{ marginRight: '0.5rem' }} />Giỏ Hàng</h1>

            {cart.length > 0 && (
                <>
                    <div className="cart-items">
                        {cart.map((item) => (
                            <CartItem key={item._id} item={item} />
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>📊 Tóm Tắt Đơn Hàng</h2>
                        <div className="summary-row">
                            <span>📦 Tổng Sản Phẩm:</span>
                            <span>{cart.length}</span>
                        </div>
                        <div className="summary-row">
                            <span>💰 Tổng Tiền:</span>
                            <span className="total-price">{formatPrice(getTotalPrice())}</span>
                        </div>
                    </div>

                    <div className="checkout-form">
                        <h2>🚚 Thông Tin Giao Hàng</h2>
                        <div className="form-group">
                            <label><FiUser size={16} style={{ marginRight: '0.5rem' }} />Họ Tên *</label>
                            <input
                                type="text"
                                name="customerName"
                                value={formData.customerName}
                                onChange={handleFormChange}
                                placeholder="Nhập họ tên của bạn"
                            />
                        </div>

                        <div className="form-group">
                            <label><FiPhone size={16} style={{ marginRight: '0.5rem' }} />Điện Thoại *</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleFormChange}
                                placeholder="Nhập số điện thoại"
                            />
                        </div>

                        <div className="form-group">
                            <label><FiMapPin size={16} style={{ marginRight: '0.5rem' }} />Địa Chỉ *</label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleFormChange}
                                placeholder="Nhập địa chỉ của bạn"
                                rows="3"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label>💳 Phương Thức Thanh Toán *</label>
                            <div className="payment-options">
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="cod"
                                        checked={formData.paymentMethod === "cod"}
                                        onChange={handleFormChange}
                                    />
                                    <span className="payment-label">🚚 Thanh Toán Khi Giao Hàng (COD)</span>
                                </label>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="bank_transfer"
                                        checked={formData.paymentMethod === "bank_transfer"}
                                        onChange={handleFormChange}
                                    />
                                    <span className="payment-label">🏦 Chuyển Khoản Ngân Hàng</span>
                                </label>
                            </div>
                        </div>

                        <button
                            className="btn checkout-btn"
                            onClick={handleCheckout}
                            disabled={isCheckingOut || !isAuthenticated}
                        >
                            {isCheckingOut ? "Đang xử lý..." : (
                                <>
                                    <FiCheck size={18} style={{ marginRight: '0.5rem' }} />
                                    Đặt Hàng
                                </>
                            )}
                        </button>

                        <button
                            className="btn continue-btn"
                            onClick={() => navigate("/")}
                        >
                            <FiArrowLeft size={18} style={{ marginRight: '0.5rem' }} />
                            Tiếp Tục Mua Sắm
                        </button>
                    </div>
                </>
            )}
            
            <BankTransferModal 
                isOpen={isBankModalOpen} 
                onClose={() => setIsBankModalOpen(false)} 
            />
        </div>
    );
};

export default Cart;