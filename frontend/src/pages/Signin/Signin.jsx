import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/api";
import { AuthContext } from "../../context/AuthContext";

export default function Signin() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("login");

  const handleSignin = async () => {
    if (!form.email || !form.password) {
      alert("All fields required");
      return;
    }

    try {
      const res = await api.post("/auth/signin", form);

      if (res.data.status) {
        alert("OTP sent to email");
        setStep("otp");
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) {
      alert("Enter OTP");
      return;
    }

    try {
      const res = await api.post("/auth/verifyotp", {
        email: form.email,
        otp
      });

      if (res.data.status) {
        const userRes = await api.get("/auth/currentuser");

        login(userRes.data.user);

        // ✅ Role Based Redirect
        if (userRes.data.user.role === "admin") {
         navigate("/admin/dashboard");
        } else {
          navigate("/home");
        }
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto border rounded mt-10">
      {step === "login" ? (
        <>
          <h2 className="text-xl mb-4 text-center">Signin</h2>

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full mb-3 p-2 border rounded"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            className="w-full mb-3 p-2 border rounded"
          />

          <Link to="/signup" className="text-blue-600 text-sm">
            Don't have an account? Signup
          </Link>

          <button
            onClick={handleSignin}
            className="w-full bg-green-600 text-white p-2 rounded mt-3"
          >
            Login
          </button>
        </>
      ) : (
        <>
          <h2 className="text-xl mb-4 text-center">Verify OTP</h2>

          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full mb-3 p-2 border rounded"
          />

          <button
            onClick={handleVerifyOtp}
            className="w-full bg-blue-600 text-white p-2 rounded"
          >
            Verify OTP
          </button>
        </>
      )}
    </div>
  );
}