import React, { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiMail, FiLock, FiLogIn, FiEye, FiEyeOff } from "react-icons/fi";
import { login } from "../services/authService";
import { AuthContext } from "../context/AuthContext";
import { NotificationContext } from "../context/NotificationContext";
import GoogleSignIn from "../components/GoogleSignIn";
import { validateEmail } from "../utils/helpers";
import "../styles/auth.css";

const Login = () => {
    const navigate = useNavigate();
    const { login: contextLogin, isAuthenticated } = useContext(AuthContext);
    const { showNotification } = useContext(NotificationContext);
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validateEmail(formData.email)) {
            setError("Vui lòng nhập email hợp lệ");
            return;
        }

        if (formData.password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự");
            return;
        }

        try {
            setLoading(true);
            const response = await login(formData.email, formData.password);
            contextLogin(response.data.user, response.data.token);
            showNotification("✅ Đăng nhập thành công!", "success", 3000);
            navigate("/");
        } catch (err) {
            const errorMsg = err.response?.data?.message || "Đăng nhập thất bại";
            setError(errorMsg);
            showNotification("❌ " + errorMsg, "error", 3000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1>🔐 Đăng Nhập</h1>
                <p style={{ textAlign: "center", color: "#666", marginBottom: "2rem", fontSize: "0.95rem" }}>
                    Nhập thông tin của bạn để tiếp tục
                </p>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">
                            <FiMail size={16} />
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Nhập địa chỉ email của bạn"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            <FiLock size={16} />
                            Mật Khẩu
                        </label>
                        <div style={{ position: "relative" }}>
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Nhập mật khẩu của bạn"
                                required
                                style={{ paddingRight: "2.5rem" }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: "absolute",
                                    right: "1rem",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    color: "#666",
                                    display: "flex",
                                    alignItems: "center"
                                }}
                            >
                                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? "Đang Đăng Nhập..." : (
                            <>
                                <FiLogIn size={18} />
                                Đăng Nhập
                            </>
                        )}
                    </button>
                </form>

                <div className="auth-divider">
                    <span>HOẶC</span>
                </div>

                <div className="social-login">
                    <GoogleSignIn />
                </div>

                <p className="auth-link">
                    Chưa có tài khoản? <Link to="/register">Đăng ký tại đây</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
