import axiosClient from "../api/axiosClient";

export const getProducts = (params) => {
    return axiosClient.get("/products", { params });
};

export const getProductById = (id) => {
    return axiosClient.get(`/products/${id}`);
};

export const createProduct = (data) => {
    return axiosClient.post("/products", data);
};

export const updateProduct = (id, data) => {
    return axiosClient.put(`/products/${id}`, data);
};

export const deleteProduct = (id) => {
    return axiosClient.delete(`/products/${id}`);
};
