import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminSidebar from "../../../components/AdminSidebar/AdminSidebar";
import { getDashboardStats } from "../../../api/admin_api";
import api from "../../../api/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMovies: 0,
    mostRated: null,
    activeUsers: 0,
  });
  const [recentMovies, setRecentMovies] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch dashboard stats
      const statsRes = await getDashboardStats();
      if (statsRes.status) {
        setStats({
          totalUsers: statsRes.totalUsers || 0,
          totalMovies: statsRes.totalMovies || 0,
          mostRated: statsRes.mostRated || null,
          activeUsers: statsRes.activeUsers || 0,
        });
      }

      // Fetch recent movies
      const moviesRes = await api.get("/movies?limit=5&sort=newest");
      if (moviesRes.data.status) {
        setRecentMovies(moviesRes.data.data?.movies || moviesRes.data.data || []);
      }

      // Fetch recent users
      const usersRes = await api.get("/admin/getuser");
      if (usersRes.data.status) {
        setRecentUsers((usersRes.data.data?.users || usersRes.data.users || []).slice(0, 5));
      }
    } catch (err) {
      console.error("Error fetching dashboard data:", err.message);
    } finally {
      setLoading(false);
    }
  };

  // Sample data for charts (in production, this would come from backend)
  const monthlyData = [
    { month: "Jan", users: 120, movies: 15 },
    { month: "Feb", users: 180, movies: 22 },
    { month: "Mar", users: 250, movies: 30 },
    { month: "Apr", users: 210, movies: 25 },
    { month: "May", users: 320, movies: 45 },
    { month: "Jun", users: 380, movies: 52 },
  ];

  const maxUsers = Math.max(...monthlyData.map(d => d.users));
  const maxMovies = Math.max(...monthlyData.map(d => d.movies));

  if (loading) {
    return (
      <div className="admin-layout">
        <AdminSidebar />
        <div className="admin-main">
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main">
        {/* Header */}
        <div className="admin-header">
          <div>
            <h1 className="admin-title">Dashboard</h1>
            <p className="admin-subtitle">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="admin-actions">
            <Link to="/admin/add-movie" className="btn btn-primary">
              <i className="bi bi-plus-lg"></i> Add Movie
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card" data-aos="fade-up" data-aos-delay="100">
            <div className="stat-icon" style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}>
              <i className="bi bi-people-fill"></i>
            </div>
            <div className="stat-info">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up"></i> 12%
            </div>
          </div>

          <div className="stat-card" data-aos="fade-up" data-aos-delay="200">
            <div className="stat-icon" style={{ background: "linear-gradient(135deg, #10b981 0%, #059669 100%)" }}>
              <i className="bi bi-film"></i>
            </div>
            <div className="stat-info">
              <h3>{stats.totalMovies}</h3>
              <p>Total Movies</p>
            </div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up"></i> 8%
            </div>
          </div>

          <div className="stat-card" data-aos="fade-up" data-aos-delay="300">
            <div className="stat-icon" style={{ background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" }}>
              <i className="bi bi-star-fill"></i>
            </div>
            <div className="stat-info">
              <h3>{stats.mostRated?.averageRating?.toFixed(1) || "0.0"}</h3>
              <p>Top Rating</p>
            </div>
            <div className="stat-trend">
              <i className="bi bi-star-fill"></i> Best
            </div>
          </div>

          <div className="stat-card" data-aos="fade-up" data-aos-delay="400">
            <div className="stat-icon" style={{ background: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)" }}>
              <i className="bi bi-person-check-fill"></i>
            </div>
            <div className="stat-info">
              <h3>{stats.activeUsers}</h3>
              <p>Active Users</p>
            </div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up"></i> 5%
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-section">
          <div className="chart-card" data-aos="fade-up" data-aos-delay="500">
            <div className="chart-header">
              <h3>Statistics Overview</h3>
              <span className="chart-period">Last 6 Months</span>
            </div>
            <div className="bar-chart">
              {monthlyData.map((item, index) => (
                <div className="bar-item" key={index}>
                  <div className="bar-wrapper">
                    <div 
                      className="bar bar-users" 
                      style={{ height: `${(item.users / maxUsers) * 100}%` }}
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <span className="bar-value">{item.users}</span>
                    </div>
                    <div 
                      className="bar bar-movies" 
                      style={{ height: `${(item.movies / maxMovies) * 100}%` }}
                      data-aos="fade-up"
                      data-aos-delay={index * 100 + 50}
                    >
                      <span className="bar-value">{item.movies}</span>
                    </div>
                  </div>
                  <span className="bar-label">{item.month}</span>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-color" style={{ background: "#6366f1" }}></span>
                <span>Users</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ background: "#10b981" }}></span>
                <span>Movies</span>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="quick-actions-card" data-aos="fade-up" data-aos-delay="600">
            <div className="chart-header">
              <h3>Quick Actions</h3>
            </div>
            <div className="quick-actions">
              <Link to="/admin/add-movie" className="quick-action">
                <i className="bi bi-plus-circle"></i>
                <span>Add Movie</span>
              </Link>
              <Link to="/admin/manage-users" className="quick-action">
                <i className="bi bi-people"></i>
                <span>Manage Users</span>
              </Link>
              <Link to="/admin/add-movie" className="quick-action">
                <i className="bi bi-tag"></i>
                <span>Manage Genres</span>
              </Link>
              <Link to="/admin/dashboard" className="quick-action">
                <i className="bi bi-bar-chart"></i>
                <span>View Reports</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Data Tables */}
        <div className="tables-section">
          {/* Recent Movies */}
          <div className="table-card" data-aos="fade-up" data-aos-delay="700">
            <div className="table-header">
              <h3>Recent Movies</h3>
              <Link to="/admin/add-movie" className="view-all">View All</Link>
            </div>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Movie</th>
                    <th>Genre</th>
                    <th>Year</th>
                    <th>Rating</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentMovies.length > 0 ? (
                    recentMovies.map((movie) => (
                      <tr key={movie._id}>
                        <td>
                          <div className="movie-cell">
                            <img 
                              src={movie.poster || "https://via.placeholder.com/40x60"} 
                              alt={movie.title}
                              onError={(e) => e.target.src = "https://via.placeholder.com/40x60"}
                            />
                            <span>{movie.title}</span>
                          </div>
                        </td>
                        <td>
                          <span className="badge badge-primary">
                            {movie.genre?.[0] || "N/A"}
                          </span>
                        </td>
                        <td>{movie.releaseYear || "N/A"}</td>
                        <td>
                          <span className="rating">
                            <i className="bi bi-star-fill"></i> 
                            {movie.averageRating?.toFixed(1) || "0.0"}
                          </span>
                        </td>
                        <td>
                          <Link 
                            to={`/admin/edit-movie/${movie._id}`}
                            className="btn-icon"
                          >
                            <i className="bi bi-pencil"></i>
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">No movies found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Users */}
          <div className="table-card" data-aos="fade-up" data-aos-delay="800">
            <div className="table-header">
              <h3>Recent Users</h3>
              <Link to="/admin/manage-users" className="view-all">View All</Link>
            </div>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.length > 0 ? (
                    recentUsers.map((user) => (
                      <tr key={user._id}>
                        <td>
                          <div className="user-cell">
                            <div className="user-avatar">
                              {user.user?.name?.charAt(0) || "U"}
                            </div>
                            <div>
                              <span className="user-name">{user.user?.name || user.email}</span>
                              <span className="user-email">{user.email}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${user.user?.role === "admin" ? "badge-warning" : "badge-primary"}`}>
                            {user.user?.role || "user"}
                          </span>
                        </td>
                        <td>{user.user?.createdAt ? new Date(user.user.createdAt).toLocaleDateString() : "N/A"}</td>
                        <td>
                          <span className="badge badge-success">Active</span>
                        </td>
                        <td>
                          <button className="btn-icon">
                            <i className="bi bi-three-dots"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">No users found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


