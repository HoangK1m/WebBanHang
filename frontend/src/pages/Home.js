import React, { useState, useEffect, useCallback } from "react";
import { FiSearch } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import "../styles/Home.css";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            const params = {};
            if (searchTerm) params.search = searchTerm;
            if (selectedCategory) params.category = selectedCategory;

            const response = await getProducts(params);
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    }, [searchTerm, selectedCategory]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const categories = ["Laptop", "Smartphone", "Tablet", "Headphones", "Accessories"];

    return (
        <div className="home">
            <div className="home-header">
                <h1>💎 ElectroHub</h1>
                <p>Khám phá thiết bị điện tử chất lượng cao với giá cực tốt</p>
            </div>

            <div className="filters">
                <div className="search-box">
                    <FiSearch size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="🔍 Tìm kiếm sản phẩm..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="categories-horizontal">
                <button 
                    className={`category-btn ${!selectedCategory ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('')}
                >
                    🏪 Tất Cả
                </button>
                {categories.map((cat) => (
                    <button 
                        key={cat}
                        className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat === 'Laptop' && '💻'} {cat === 'Smartphone' && '📱'} {cat === 'Tablet' && '📲'} {cat === 'Headphones' && '🎧'} {cat === 'Accessories' && '⚙️'} {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="loading">⏳ Đang tải sản phẩm...</div>
            ) : (
                <div className="products-container">
                    {products.length > 0 ? (
                        products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))
                    ) : (
                        <p className="no-products">😕 Không tìm thấy sản phẩm nào. Vui lòng thử tìm kiếm khác!</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
