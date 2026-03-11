import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import "./index.css";

// Pages
import Signin from "./pages/Signin/Signin";
import Signup from "./pages/Signup/Signup";
import Verifyotp from "./pages/Verifyotp/Verifyotp";
import Forgetpass from "./pages/Forgetpass/Forgetpass";
import Verifyforgetpass from "./pages/Verifyforgetpass/Verifyforgetpass";
import Changepass from "./pages/Changepass/Changepass";

// User Pages
import Home from "./pages/Home/Home";
import Profile from "./pages/Profile/Profile";
import MovieDetails from "./pages/user/MovieDetails/MovieDetails";
import Favorites from "./pages/user/Favorites/Favorites";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard/AdminDashboard";
import AddEditMovie from "./pages/admin/AddEditMovie/AddEditMovie";
import ManageUsers from "./pages/admin/ManageUsers/ManageUsers";
import ManageGenres from "./pages/admin/ManageGenres/ManageGenres";

// Route Guards
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/vo" element={<Verifyotp />} />
      <Route path="/fp" element={<Forgetpass />} />
      <Route path="/vfp" element={<Verifyforgetpass />} />
      <Route path="/movies" element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetails />} />

      {/* Protected User Routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/cp"
        element={
          <ProtectedRoute>
            <Changepass />
          </ProtectedRoute>
        }
      />

      <Route
        path="/favorites"
        element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/add-movie"
        element={
          <AdminRoute>
            <AddEditMovie />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/edit-movie/:id"
        element={
          <AdminRoute>
            <AddEditMovie />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/manage-users"
        element={
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/manage-genres"
        element={
          <AdminRoute>
            <ManageGenres />
          </AdminRoute>
        }
      />

      {/* Default */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

