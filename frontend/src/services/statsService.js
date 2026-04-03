import axiosClient from "../api/axiosClient";

export const getAdminStats = () => {
    return axiosClient.get("/orders/admin/stats");
};
