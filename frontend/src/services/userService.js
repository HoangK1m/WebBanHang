import axiosClient from "../api/axiosClient";

export const getAllUsers = async () => {
  try {
    const response = await axiosClient.get("/auth/admin/users");
    return response.data.users || response.data || [];
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const getUserById = async (userId) => {
  try {
    const response = await axiosClient.get(`/auth/admin/users/${userId}`);
    return response.data.user || response.data;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
};

export const disableUser = async (userId) => {
  try {
    const response = await axiosClient.put(`/auth/admin/users/${userId}/disable`);
    return response.data.user || response.data;
  } catch (error) {
    console.error("Error disabling user:", error);
    throw error;
  }
};

export const enableUser = async (userId) => {
  try {
    const response = await axiosClient.put(`/auth/admin/users/${userId}/enable`);
    return response.data.user || response.data;
  } catch (error) {
    console.error("Error enabling user:", error);
    throw error;
  }
};

export const updateUserRole = async (userId, role) => {
  try {
    const response = await axiosClient.put(`/auth/admin/users/${userId}/role`, { role });
    return response.data.user || response.data;
  } catch (error) {
    console.error("Error updating user role:", error);
    throw error;
  }
};
