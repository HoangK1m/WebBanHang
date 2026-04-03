import axiosClient from "../api/axiosClient";

export const createOrder = (data) => {
    return axiosClient.post("/orders", data);
};

export const getUserOrders = () => {
    return axiosClient.get("/orders/user");
};

export const getAllOrders = () => {
    return axiosClient.get("/orders");
};

export const getOrderById = (id) => {
    return axiosClient.get(`/orders/${id}`);
};

export const updateOrderStatus = (id, status) => {
    return axiosClient.put(`/orders/${id}`, { status });
};
