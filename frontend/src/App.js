import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { NotificationProvider } from "./context/NotificationContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NotificationContainer from "./components/NotificationContainer";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminUsers from "./pages/AdminUsers";
import UserProducts from "./pages/UserProducts";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <CartProvider>
                    <NotificationProvider>
                        <div className="app">
                            <Navbar />
                            <NotificationContainer />
                            <main className="main-content">
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/product/:id" element={<ProductDetail />} />
                                    <Route path="/products" element={<UserProducts />} />
                                    <Route path="/cart" element={<Cart />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/register" element={<Register />} />
                                    <Route
                                        path="/profile"
                                        element={
                                            <PrivateRoute>
                                                <Profile />
                                            </PrivateRoute>
                                        }
                                    />
                                    <Route
                                        path="/orders"
                                        element={
                                            <PrivateRoute>
                                                <Orders />
                                            </PrivateRoute>
                                        }
                                    />
                                    {/* Admin Routes */}
                                    <Route
                                        path="/admin"
                                        element={
                                            <PrivateRoute requiredRole="admin">
                                                <Admin />
                                            </PrivateRoute>
                                        }
                                    />
                                    <Route
                                        path="/admin/dashboard"
                                        element={
                                            <PrivateRoute requiredRole="admin">
                                                <AdminDashboard />
                                            </PrivateRoute>
                                        }
                                    />
                                    <Route
                                        path="/admin/products"
                                        element={
                                            <PrivateRoute requiredRole="admin">
                                                <AdminProducts />
                                            </PrivateRoute>
                                        }
                                    />
                                    <Route
                                        path="/admin/users"
                                        element={
                                            <PrivateRoute requiredRole="admin">
                                                <AdminUsers />
                                            </PrivateRoute>
                                        }
                                    />
                                </Routes>
                            </main>
                            <Footer />
                        </div>
                    </NotificationProvider>
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
