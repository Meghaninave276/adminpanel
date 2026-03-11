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

// Get dashboard stats - the response is nested in data.data
export const getDashboardStats = async () => {
  const res = await api.get("/dashboard/stats");
  // Return the overview data directly for easier access
  const data = res.data;
  if (data.status && data.data) {
    return {
      status: true,
      totalUsers: data.data.overview?.totalUsers || 0,
      totalMovies: data.data.overview?.totalMovies || 0,
      totalReviews: data.data.overview?.totalReviews || 0,
      activeUsers: data.data.overview?.activeUsersLast30Days || 0,
      mostRated: data.data.topRatedMovies?.[0] || null,
      ...data.data.overview
    };
  }
  return { status: false, totalUsers: 0, totalMovies: 0, activeUsers: 0 };
};
