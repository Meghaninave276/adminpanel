import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function AdminSidebar() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const handleLogout = async () => {
    await logout();
    navigate("/signin");
  };

  const linkClass = ({ isActive }) =>
    `p-2 rounded ${
      isActive ? "bg-gray-700" : "hover:bg-gray-700"
    }`;

  return (
    <div className="w-64 h-screen bg-gray-900 text-white fixed left-0 top-0 p-5">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <nav className="flex flex-col space-y-3">
        <NavLink to="/admin/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/admin/addmovie" className={linkClass}>
          Add Movie
        </NavLink>

        <NavLink to="/admin/manageusers" className={linkClass}>
          Manage Users
        </NavLink>

        <button
          onClick={handleLogout}
          className="bg-red-500 mt-5 p-2 rounded"
        >
          Logout
        </button>
      </nav>
    </div>
  );
}