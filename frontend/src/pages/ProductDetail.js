import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingCart, FiCheck } from "react-icons/fi";
import { getProductById } from "../services/productService";
import { CartContext } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import { getImageUrl } from "../api/axiosClient";
import "../styles/ProductDetail.css";

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await getProductById(id);
            setProduct(response.data);
        } catch (error) {
            console.error("Lỗi khi lấy sản phẩm:", error);
            alert("Đơn hàng không tìm được");
            navigate("/");
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
        setTimeout(() => navigate("/cart"), 1500);
    };

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    if (!product) {
        return <div className="error">Sản phẩm không tìm được</div>;
    }

    return (
        <div className="product-detail">
            <div className="product-detail-container">
                <div className="product-detail-image">
                    <img src={getImageUrl(product.image)} alt={product.name} />
                </div>

                <div className="product-detail-info">
                    <h1>{product.name}</h1>
                    <p className="product-category">📦 Danh Mục: {product.category}</p>
                    <p className="product-price">{formatPrice(product.price)}</p>

                    <div className="product-stock">
                        {product.stock > 0 ? (
                            <span className="in-stock">✓ Còn Hàng ({product.stock} sẳn phẩm có sẵn)</span>
                        ) : (
                            <span className="out-of-stock">✗ Hết Hàng</span>
                        )}
                    </div>

                    <div className="product-description">
                        <h3>📝 Mô Tả</h3>
                        <p>{product.description}</p>
                    </div>


                    {product.stock > 0 && (
                        <div className="product-action">
                            <div className="quantity-selector">
                                <label htmlFor="quantity">Số Lượng: </label>
                                <button 
                                    className="qty-btn"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                >
                                    <FiMinus size={16} />
                                </button>
                                <input
                                    type="number"
                                    id="quantity"
                                    min="1"
                                    max={product.stock}
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.min(parseInt(e.target.value) || 1, product.stock))}
                                />
                                <button 
                                    className="qty-btn"
                                    onClick={() => setQuantity(Math.min(quantity + 1, product.stock))}
                                    disabled={quantity >= product.stock}
                                >
                                    <FiPlus size={16} />
                                </button>
                            </div>

                            <button 
                                className={`btn add-to-cart-btn ${added ? 'added' : ''}`} 
                                onClick={handleAddToCart}
                            >
                                {added ? (
                                    <>
                                        <FiCheck size={18} style={{ marginRight: '0.5rem' }} />
                                        Đã Thêm!
                                    </>
                                ) : (
                                    <>
                                        <FiShoppingCart size={18} style={{ marginRight: '0.5rem' }} />
                                        Thêm Vào Giỏ
                                    </>
                                )}
                            </button>
                        </div>
                    )}

                    <button className="btn back-btn" onClick={() => navigate("/")}>
                        <FiArrowLeft size={18} style={{ marginRight: '0.5rem' }} />
                        Quay lại
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
