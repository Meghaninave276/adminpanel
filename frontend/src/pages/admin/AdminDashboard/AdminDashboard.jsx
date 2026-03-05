import React, { useEffect, useState } from "react";
import AdminSidebar from "../../../components/AdminSidebar";
import { getDashboardStats } from "../../../api/adminApi";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMovies: 0,
    mostRated: "",
    activeUsers: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await getDashboardStats();
      if (res.status) {
        setStats(res);
      }
    } catch (err) {
      console.error("Error fetching dashboard stats:", err.message);
    }
  };

  return (
    <div className="flex">
      <AdminSidebar />

      <div className="ml-64 w-full p-6">
        <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-500 text-white p-4 rounded shadow">
            <h3>Total Users</h3>
            <p className="text-3xl">{stats.totalUsers}</p>
          </div>

          <div className="bg-green-500 text-white p-4 rounded shadow">
            <h3>Total Movies</h3>
            <p className="text-3xl">{stats.totalMovies}</p>
          </div>

          <div className="bg-yellow-500 text-white p-4 rounded shadow">
            <h3>Most Rated Movie</h3>
            <p>{stats.mostRated?.title || "N/A"}</p>
          </div>

          <div className="bg-red-500 text-white p-4 rounded shadow">
            <h3>Active Users</h3>
            <p className="text-3xl">{stats.activeUsers}</p>
          </div>
        </div>
      </div>
    </div>
  );
}