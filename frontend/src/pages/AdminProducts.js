import React, { useState, useEffect } from "react";
import { FiEdit2, FiTrash2, FiUploadCloud, FiMenu } from "react-icons/fi";
import AdminSidebar from "../components/AdminSidebar";
import { uploadImage } from "../services/uploadService";
import { createProduct, updateProduct, getProducts, deleteProduct } from "../services/productService";
import { formatPrice } from "../utils/helpers";
import { getImageUrl } from "../api/axiosClient";
import "../styles/AdminProducts.css";

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [file, setFile] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const [isUploading, setIsUploading] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterCategory, setFilterCategory] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        category: "",
        image: "",
        stock: "",
        specifications: {
            brand: "",
            model: "",
            color: "",
            weight: "",
            dimensions: "",
            warranty: "",
            rating: 0,
            reviews: 0,
            features: []
        }
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await getProducts({});
            setProducts(response.data);
        } catch (error) {
            console.error("Lỗi khi lấy sản phẩm:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUploadImage = async () => {
        if (!file) {
            alert("Vui lòng chọn hình ảnh");
            return;
        }

        try {
            setIsUploading(true);
            const response = await uploadImage(file);
            
            // Handle different response formats
            const imageUrl = response.data?.imageUrl || response.data?.url || response.data;
            
            if (imageUrl) {
                setImageUrl(imageUrl);
                setFormData((prev) => ({
                    ...prev,
                    image: imageUrl
                }));
                setFile(null);
                alert("Hình ảnh đã được tải lên thành công");
            } else {
                alert("Lỗi: Không nhận được URL hình ảnh từ server");
            }
        } catch (error) {
            console.error("Lỗi khi tải hình ảnh:", error);
            alert("Lỗi khi tải hình ảnh: " + (error.response?.data?.message || error.message));
        } finally {
            setIsUploading(false);
        }
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSpecificationChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            specifications: {
                ...prev.specifications,
                [name]: value
            }
        }));
    };

    const handleFeaturesChange = (e) => {
        const features = e.target.value.split('\n').filter(f => f.trim());
        setFormData((prev) => ({
            ...prev,
            specifications: {
                ...prev.specifications,
                features: features
            }
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.image) {
            alert("Vui lòng điền đầy đủ các trường bắt buộc");
            return;
        }

        try {
            if (editingId) {
                await updateProduct(editingId, formData);
                alert("Sản phẩm đã được cập nhật thành công");
                setEditingId(null);
            } else {
                await createProduct(formData);
                alert("Sản phẩm đã được tạo thành công");
            }

            resetForm();
            fetchProducts();
        } catch (error) {
            console.error("Lỗi khi lưu sản phẩm:", error);
            alert("Lỗi khi lưu sản phẩm");
        }
    };

    const resetForm = () => {
        setFormData({
            name: "",
            price: "",
            description: "",
            category: "",
            image: "",
            stock: "",
            specifications: {
                brand: "",
                model: "",
                color: "",
                weight: "",
                dimensions: "",
                warranty: "",
                rating: 0,
                reviews: 0,
                features: []
            }
        });
        setImageUrl("");
        setEditingId(null);
    };

    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            price: product.price,
            description: product.description,
            category: product.category,
            image: product.image,
            stock: product.stock,
            specifications: product.specifications || {
                brand: "",
                model: "",
                color: "",
                weight: "",
                dimensions: "",
                warranty: "",
                rating: 0,
                reviews: 0,
                features: []
            }
        });
        setImageUrl(product.image);
        setEditingId(product._id);
        window.scrollTo({ top: 300, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
            try {
                await deleteProduct(id);
                alert("Sản phẩm đã được xóa thành công");
                fetchProducts();
            } catch (error) {
                console.error("Lỗi khi xóa sản phẩm:", error);
                alert("Lỗi khi xóa sản phẩm");
            }
        }
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = !filterCategory || product.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    const categories = ["Laptop", "Smartphone", "Tablet", "Headphones", "Accessories"];

    return (
        <div className="admin-products-wrapper">
            <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

            <div className="admin-products-container">
                <div className="admin-header">
                    <button
                        className="menu-toggle"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <FiMenu size={24} />
                    </button>
                    <h1>📦 Quản Lý Sản Phẩm</h1>
                </div>

                {/* Form Section */}
                <div className="form-card">
                    <h2>
                        {editingId ? "✏️ Chỉnh Sửa Sản Phẩm" : "➕ Thêm Sản Phẩm Mới"}
                    </h2>

                    <form onSubmit={handleSubmit} className="product-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Tên Sản Phẩm *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleFormChange}
                                    placeholder="Nhập tên sản phẩm"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Danh Mục</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleFormChange}
                                >
                                    <option value="">Chọn danh mục</option>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Giá *</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleFormChange}
                                    placeholder="Nhập giá"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Kho Hàng</label>
                                <input
                                    type="number"
                                    name="stock"
                                    value={formData.stock}
                                    onChange={handleFormChange}
                                    placeholder="Số lượng tồn kho"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Mô Tả</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleFormChange}
                                placeholder="Nhập mô tả sản phẩm"
                                rows="3"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label>Hình Ảnh Sản Phẩm *</label>
                            <div className="image-upload">
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                    accept="image/*"
                                />
                                <button
                                    type="button"
                                    onClick={handleUploadImage}
                                    disabled={isUploading}
                                    className="upload-btn"
                                >
                                    {isUploading ? (
                                        "Đang tải lên..."
                                    ) : (
                                        <>
                                            <FiUploadCloud size={18} />
                                            Tải Lên Hình Ảnh
                                        </>
                                    )}
                                </button>
                            </div>

                            {imageUrl && (
                                <div className="image-preview">
                                    <img src={imageUrl} alt="Preview" />
                                    <p>Hình ảnh đã chọn</p>
                                </div>
                            )}
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary">
                                {editingId ? "🔄 Cập Nhật" : "➕ Thêm Sản Phẩm"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="btn btn-cancel"
                                    onClick={resetForm}
                                >
                                    ❌ Hủy
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Products List Section */}
                <div className="products-list-card">
                    <div className="list-header">
                        <h2>📋 Danh Sách Sản Phẩm ({filteredProducts.length})</h2>

                        <div className="filters">
                            <input
                                type="text"
                                placeholder="🔍 Tìm kiếm sản phẩm..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />

                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="filter-select"
                            >
                                <option value="">Tất cả danh mục</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Đang tải sản phẩm...</p>
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="empty-state">
                            <p>📭 Không có sản phẩm nào</p>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {filteredProducts.map((product) => (
                                <div key={product._id} className="product-item">
                                    <div className="product-image">
                                        <img
                                            src={getImageUrl(product.image)}
                                            alt={product.name}
                                        />
                                    </div>

                                    <div className="product-info">
                                        <h3>{product.name}</h3>
                                        <p className="category">{product.category}</p>
                                        <p className="description">{product.description?.substring(0, 60)}...</p>

                                        <div className="product-meta">
                                            <span className="price">{formatPrice(product.price)}</span>
                                            <span className={`stock ${product.stock > 0 ? "in-stock" : "out-stock"}`}>
                                                📦 {product.stock > 0 ? `${product.stock} còn` : "Hết hàng"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="product-actions">
                                        <button
                                            className="btn-action btn-edit"
                                            onClick={() => handleEdit(product)}
                                            title="Chỉnh sửa"
                                        >
                                            <FiEdit2 size={18} />
                                        </button>
                                        <button
                                            className="btn-action btn-delete"
                                            onClick={() => handleDelete(product._id)}
                                            title="Xóa"
                                        >
                                            <FiTrash2 size={18} />
                                        </button>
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

export default AdminProducts;
