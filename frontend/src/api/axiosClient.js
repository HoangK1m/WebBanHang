import axios from "axios";

const axiosClient = axios.create({
    baseURL: "http://localhost:5000/api",
});

// Add token to requests
axiosClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Helper function to construct full image URL
export const getImageUrl = (imagePath) => {
    if (!imagePath) return "";
    if (imagePath.startsWith("http")) {
        return imagePath; // Already full URL
    }
    return `http://localhost:5000${imagePath}`;
};

export default axiosClient;
