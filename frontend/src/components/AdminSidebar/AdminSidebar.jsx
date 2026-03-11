import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function AdminSidebar() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const handleLogout = async () => {
    await logout();
    navigate("/signin");
  };

  const linkClass = ({ isActive }) =>
    `sidebar-link ${isActive ? "active" : ""}`;

  return (
    <div className="admin-sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <i className="bi bi-film"></i>
        CineVault
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <NavLink to="/admin/dashboard" className={linkClass}>
          <i className="bi bi-grid-1x2"></i>
          Dashboard
        </NavLink>

        <NavLink to="/admin/add-movie" className={linkClass}>
          <i className="bi bi-plus-circle"></i>
          Add Movie
        </NavLink>

        <NavLink to="/admin/manage-users" className={linkClass}>
          <i className="bi bi-people"></i>
          Manage Users
        </NavLink>

        <NavLink to="/admin/manage-genres" className={linkClass}>
          <i className="bi bi-tag"></i>
          Manage Genres
        </NavLink>

        <NavLink to="/" className={linkClass}>
          <i className="bi bi-house"></i>
          Back to Home
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button
          onClick={handleLogout}
          className="sidebar-link"
          style={{ width: "100%", border: "none", background: "none", cursor: "pointer", textAlign: "left" }}
        >
          <i className="bi bi-box-arrow-right"></i>
          Logout
        </button>
      </div>
    </div>
  );
}

