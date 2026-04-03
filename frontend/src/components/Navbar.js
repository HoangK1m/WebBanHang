import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { FiShoppingCart, FiLogOut, FiLogIn, FiUserPlus, FiHome, FiSettings, FiUser } from "react-icons/fi";
import "../styles/Navbar.css";

const Navbar = () => {
    const { user, isAuthenticated, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    {/* Could add icon here */}
                    💎 ElectroHub
                </Link>

                <div className="nav-menu">
                    <Link to="/" className="nav-link">
                        <FiHome size={18} />
                        Trang Chủ
                    </Link>

                    <Link to="/products" className="nav-link">
                        📦 Sản Phẩm
                    </Link>

                    <Link to="/cart" className="nav-link">
                        <FiShoppingCart size={18} />
                        Giỏ Hàng <span className="cart-badge">{cart.length}</span>
                    </Link>

                    {isAuthenticated ? (
                        <>
                            {user?.role === "admin" && (
                                <Link to="/admin/dashboard" className="nav-link admin-link">
                                    <FiSettings size={18} />
                                    📊 Admin
                                </Link>
                            )}

                            <Link to="/orders" className="nav-link">
                                📋 Đơn Hàng
                            </Link>

                            <Link to="/profile" className="nav-link profile-link">
                                <FiUser size={18} />
                                Tài Khoản
                            </Link>

                            <span className="nav-user">
                                👤 {user?.username}
                            </span>

                            <button onClick={handleLogout} className="nav-link logout-link">
                                <FiLogOut size={18} />
                                Đăng Xuất
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-btn login-btn">
                                <FiLogIn size={18} />
                                Đăng Nhập
                            </Link>

                            <Link to="/register" className="nav-btn register-btn">
                                <FiUserPlus size={18} />
                                Đăng Ký
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
