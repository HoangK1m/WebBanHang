import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart, FiSearch, FiFilter } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import "../styles/UserProducts.css";

const UserProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const navigate = useNavigate();

    const categories = ["Tất Cả", "Laptop", "Smartphone", "Tablet", "Headphones", "Accessories"];

    useEffect(() => {
        fetchProducts();
    }, [searchTerm, selectedCategory, sortBy]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const params = {};
            
            if (searchTerm) params.search = searchTerm;
            if (selectedCategory && selectedCategory !== "Tất Cả") {
                params.category = selectedCategory;
            }

            const response = await getProducts(params);
            let data = response.data;

            // Sort products
            if (sortBy === "price-low") {
                data = [...data].sort((a, b) => a.price - b.price);
            } else if (sortBy === "price-high") {
                data = [...data].sort((a, b) => b.price - a.price);
            } else if (sortBy === "name") {
                data = [...data].sort((a, b) => a.name.localeCompare(b.name));
            }

            setProducts(data);
        } catch (error) {
            console.error("Lỗi khi lấy sản phẩm:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
    };

    return (
        <div className="user-products-page">
            <div className="products-hero">
                <div className="hero-content">
                    <h1>🛍️ Cửa Hàng Sản Phẩm</h1>
                    <p>Khám phá bộ sưu tập các sản phẩm điện tử chất lượng cao</p>
                </div>
            </div>

            <div className="products-container">
                {/* Sidebar */}
                <aside className="products-sidebar">
                    <div className="filter-section">
                        <h3>
                            <FiFilter size={20} />
                            Danh Mục
                        </h3>
                        <div className="category-list">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={`category-btn ${
                                        selectedCategory === category ||
                                        (category === "Tất Cả" && selectedCategory === "")
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleCategoryChange(
                                            category === "Tất Cả" ? "" : category
                                        )
                                    }
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-section">
                        <h3>💡 Mẹo</h3>
                        <ul className="tips-list">
                            <li>Duyệt từng danh mục để tìm sản phẩm phù hợp</li>
                            <li>Sử dụng tìm kiếm để tìm sản phẩm cụ thể</li>
                            <li>So sánh giá và thông số kỹ thuật</li>
                            <li>Đọc review từ người dùng khác</li>
                        </ul>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="products-main">
                    {/* Search and Sort Bar */}
                    <div className="products-toolbar">
                        <div className="search-box">
                            <FiSearch size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="🔍 Tìm kiếm sản phẩm..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        <div className="sort-box">
                            <label htmlFor="sort">Sắp xếp:</label>
                            <select
                                id="sort"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="sort-select"
                            >
                                <option value="newest">Mới Nhất</option>
                                <option value="name">Tên A-Z</option>
                                <option value="price-low">Giá Thấp → Cao</option>
                                <option value="price-high">Giá Cao → Thấp</option>
                            </select>
                        </div>
                    </div>

                    {/* Products List */}
                    <div className="products-content">
                        {loading ? (
                            <div className="loading-container">
                                <div className="spinner"></div>
                                <p>Đang tải sản phẩm...</p>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="empty-container">
                                <div className="empty-icon">📭</div>
                                <h3>Không tìm thấy sản phẩm</h3>
                                <p>
                                    Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác
                                </p>
                            </div>
                        ) : (
                            <div className="products-grid">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product._id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Results Info */}
                    {!loading && products.length > 0 && (
                        <div className="results-info">
                            <p>
                                ✅ Tìm thấy <strong>{products.length}</strong> sản phẩm
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserProducts;
