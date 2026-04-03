import React, { createContext, useState, useEffect, useMemo } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

const decodeJWT = (token) => {
    try {
        return jwtDecode(token);
    } catch (error) {
        console.error("Error decoding JWT:", error);
        return null;
    }
};

// Initialize auth state from localStorage
const initializeAuthState = () => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
        const decoded = decodeJWT(savedToken);
        if (decoded) {
            return {
                token: savedToken,
                user: {
                    id: decoded.userId,
                    role: decoded.role
                }
            };
        }
    }
    return { token: null, user: null };
};

export const AuthProvider = ({ children }) => {
    const initialState = useMemo(() => initializeAuthState(), []);
    const [user, setUser] = useState(initialState.user);
    const [token, setToken] = useState(initialState.token);
    const [loading, setLoading] = useState(false);

    // Persist token to localStorage whenever it changes
    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        } else {
            localStorage.removeItem("token");
        }
    }, [token]);

    const login = (userData, authToken) => {
        const decoded = decodeJWT(authToken);
        const userWithRole = {
            ...userData,
            id: userData.id,
            role: userData.role || decoded?.role || "user"
        };
        setUser(userWithRole);
        setToken(authToken);
        localStorage.setItem("token", authToken);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("token");
    };

    const isAdmin = user?.role === "admin";
    const isUser = user?.role === "user";

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                setLoading,
                login,
                logout,
                isAuthenticated: !!token,
                isAdmin,
                isUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
