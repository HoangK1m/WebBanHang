import React, { useContext } from "react";
import { FiX, FiMinus, FiPlus } from "react-icons/fi";
import { CartContext } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import { getImageUrl } from "../api/axiosClient";
import "../styles/CartItem.css";

const CartItem = ({ item }) => {
    const { removeFromCart, updateQuantity } = useContext(CartContext);
    const maxQuantity = item.stock || 1;
    const availableQuantities = Array.from({ length: maxQuantity }, (_, i) => i + 1);

    const handleRemove = () => {
        removeFromCart(item._id);
    };

    const handleQuantityChange = (e) => {
        const quantity = Math.min(parseInt(e.target.value), maxQuantity);
        updateQuantity(item._id, quantity);
    };

    const handleIncrement = () => {
        if (item.quantity < maxQuantity) {
            updateQuantity(item._id, item.quantity + 1);
        }
    };

    const handleDecrement = () => {
        if (item.quantity > 1) {
            updateQuantity(item._id, item.quantity - 1);
        }
    };

    return (
        <div className="cart-item">
            <div className="cart-item-image">
                <img src={getImageUrl(item.image)} alt={item.name} />
            </div>

            <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>💵 Giá: {formatPrice(item.price)}</p>
                <p className="stock-info">📦 Còn lại: {maxQuantity} sản phẩm</p>
            </div>

            <div className="cart-item-quantity">
                <label>Số Lượng:</label>
                <button 
                    className="qty-btn"
                    onClick={handleDecrement}
                    disabled={item.quantity <= 1}
                >
                    <FiMinus size={14} />
                </button>
                <select value={item.quantity} onChange={handleQuantityChange}>
                    {availableQuantities.map((num) => (
                        <option key={num} value={num}>
                            {num}
                        </option>
                    ))}
                </select>
                <button 
                    className="qty-btn"
                    onClick={handleIncrement}
                    disabled={item.quantity >= maxQuantity}
                >
                    <FiPlus size={14} />
                </button>
            </div>

            <div className="cart-item-total">
                <p className="total-label">Tổng:</p>
                <p className="total-price">{formatPrice(item.price * item.quantity)}</p>
            </div>

            <button className="btn remove-btn" onClick={handleRemove}>
                <FiX size={18} />
                Xóa
            </button>
        </div>
    );
};

export default CartItem;
