import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiPackage, FiMenu, FiX, FiUsers } from "react-icons/fi";
import "../styles/AdminSidebar.css";

const AdminSidebar = ({ isOpen, setIsOpen }) => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const menuItems = [
        { path: "/admin/dashboard", icon: FiHome, label: "📊 Dashboard" },
        { path: "/admin/products", icon: FiPackage, label: "📦 Quản lý Sản phẩm" },
        { path: "/admin/users", icon: FiUsers, label: "👥 Quản lý Người dùng" }
    ];

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>
            )}

            {/* Sidebar */}
            <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
                <div className="sidebar-header">
                    <h2>🏢 Admin Panel</h2>
                    <button
                        className="close-btn"
                        onClick={() => setIsOpen(false)}
                    >
                        <FiX size={24} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`nav-link ${
                                    isActive(item.path) ? "active" : ""
                                }`}
                                onClick={() => setIsOpen(false)}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>
        </>
    );
};

export default AdminSidebar;
