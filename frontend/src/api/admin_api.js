import api from "./api";

// Get all users
export const getUsers = async () => {
  const res = await api.get("/admin/getuser"); // ✅ correct
  return res.data;
};

// Delete a user by ID
export const deleteUser = async (id) => {
  const res = await api.delete(`/admin/deleteuser?id=${id}`); // ✅ correct
  return res.data;
};

// Get dashboard stats
export const getDashboardStats = async () => {
  const res = await api.get("/dashboard/stats");
  return res.data;
};