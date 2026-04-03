import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import { FiShoppingCart, FiCheck, FiImage } from "react-icons/fi";
import { getImageUrl } from "../api/axiosClient";
import "../styles/ProductCard.css";

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const [added, setAdded] = React.useState(false);
    const [imageError, setImageError] = useState(false);
    const [imageLoading, setImageLoading] = useState(true);

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    const handleImageLoad = () => {
        setImageLoading(false);
    };

    const handleImageError = () => {
        setImageError(true);
        setImageLoading(false);
    };

    return (
        <div className="product-card">
            <div className="product-image">
                {imageLoading && !imageError && (
                    <div className="image-loading">
                        <div className="spinner"></div>
                    </div>
                )}
                {imageError ? (
                    <div className="image-placeholder">
                        <FiImage size={48} />
                        <p>Không có hình ảnh</p>
                    </div>
                ) : (
                    <img 
                        src={getImageUrl(product.image)} 
                        alt={product.name}
                        onLoad={handleImageLoad}
                        onError={handleImageError}
                        style={{ display: imageLoading ? "none" : "block" }}
                    />
                )}
            </div>

            <div className="product-info">
                <h3 className="product-name">
                    <Link to={`/product/${product._id}`}>{product.name}</Link>
                </h3>

                <p className="product-category">📦 {product.category}</p>

                <p className="product-price">{formatPrice(product.price)}</p>

                <p className="product-stock">
                    {product.stock > 0 ? (
                        <>
                            <span className="in-stock">✓ Còn hàng</span>
                            <span className="stock-count">({product.stock} sản phẩm)</span>
                        </>
                    ) : (
                        <span className="out-of-stock">❌ Hết hàng</span>
                    )}
                </p>

                <button
                    className={`btn add-to-cart-btn ${added ? "added" : ""}`}
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                >
                    {added ? (
                        <>
                            <FiCheck size={18} />
                            Đã thêm!
                        </>
                    ) : (
                        <>
                            <FiShoppingCart size={18} />
                            Thêm vào giỏ
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
