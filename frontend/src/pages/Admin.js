import React from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Admin = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to admin dashboard on mount
        navigate("/admin/dashboard", { replace: true });
    }, [navigate]);

    // Show loading state while redirecting
    return (
        <div
            style={{
                textAlign: "center",
                padding: "40px",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}
        >
            <div>
                <div style={{ fontSize: "2rem", marginBottom: "20px" }}>
                    📊 Đang tải bảng điều khiển...
                </div>
                <div
                    style={{
                        display: "inline-block",
                        width: "40px",
                        height: "40px",
                        border: "4px solid #eee",
                        borderTop: "4px solid #667eea",
                        borderRadius: "50%",
                        animation: "spin 0.8s linear infinite"
                    }}
                ></div>
                <style>{`
                    @keyframes spin {
                        to { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        </div>
    );
};

export default Admin;
