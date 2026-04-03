import axiosClient from "../api/axiosClient";

export const register = (username, email, password, confirmPassword) => {
    return axiosClient.post("/auth/register", {
        username,
        email,
        password,
        confirmPassword
    });
};

export const login = (email, password) => {
    return axiosClient.post("/auth/login", {
        email,
        password
    });
};

export const getCurrentUser = () => {
    return axiosClient.get("/auth/me");
};

export const updateProfile = (data) => {
    return axiosClient.put("/auth/profile", data);
};
