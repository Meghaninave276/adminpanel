// App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Signin from "./pages/Signin/Signin";
import Signup from "./pages/Signup/Signup";
import Verifyotp from "./pages/Verifyotp/Verifyotp";
import Forgetpass from "./pages/Forgetpass/Forgetpass";
import Verifyforgetpass from "./pages/Verifyforgetpass/Verifyforgetpass";
import Changepass from "./pages/Changepass/Changepass";

// User Pages
import Home from "./pages/user/Home/Home";
import Profile from "./pages/Profile/Profile";

// Admin Pages
import Addemp from "./pages/Addemp/Addemp";
import Editemp from "./pages/Editemp/Editemp";

// Route Guards
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/vo" element={<Verifyotp />} />
      <Route path="/fp" element={<Forgetpass />} />
      <Route path="/vfp" element={<Verifyforgetpass />} />

      {/* Protected User Routes */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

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

      {/* Admin Routes */}
      <Route
        path="/addemp"
        element={
          <AdminRoute>
            <Addemp />
          </AdminRoute>
        }
      />

      <Route
        path="/editemp"
        element={
          <AdminRoute>
            <Editemp />
          </AdminRoute>
        }
      />

      {/* Default */}
      <Route path="/" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

export default App;