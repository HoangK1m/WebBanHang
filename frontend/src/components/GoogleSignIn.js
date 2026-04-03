import React, { useContext } from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { AuthContext } from "../context/AuthContext";
import { NotificationContext } from "../context/NotificationContext";
import { useNavigate } from "react-router-dom";

const GoogleSignIn = () => {
    const { login: contextLogin } = useContext(AuthContext);
    const { showNotification } = useContext(NotificationContext);
    const navigate = useNavigate();

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            console.log("Google Login Response:", credentialResponse);
            
            // Gửi token tới backend
            const response = await fetch("http://localhost:5000/api/auth/google", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    token: credentialResponse.credential
                })
            });

            if (!response.ok) {
                throw new Error("Đăng nhập Google thất bại");
            }

            const data = await response.json();
            
            // Lưu user info và token vào context
            contextLogin(data.user, data.token);
            showNotification("✅ Đăng nhập bằng Google thành công!", "success", 3000);
            navigate("/");
        } catch (error) {
            console.error("Google Sign-In Error:", error);
            showNotification("❌ Lỗi khi đăng nhập bằng Google", "error", 3000);
        }
    };

    const handleGoogleError = () => {
        showNotification("❌ Đăng nhập Google thất bại", "error", 3000);
    };

    return (
        <GoogleOAuthProvider clientId="316600150390-pg3anhda0d8qh4pad7m1nfqrg35fu2rf.apps.googleusercontent.com">
            <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                text="signin_with"
                theme="outline"
                size="large"
            />
        </GoogleOAuthProvider>
    );
};

export default GoogleSignIn;
