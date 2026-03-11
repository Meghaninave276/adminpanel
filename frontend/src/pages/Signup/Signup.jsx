import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    role: "user"
  });

  const handleSignup = async () => {
    if (!form.email || !form.password || !form.name) {
      alert("All fields required");
      return;
    }

    try {
      const res = await api.post("/auth/signup", form);

      alert(res.data.message);

      if (res.data.status) {
        navigate("/signin");
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl mb-4 text-center">Signup</h2>

      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
        className="w-full mb-3 p-2 border rounded"
      />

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

      {/* ✅ Role Select Option */}
      <select
        value={form.role}
        onChange={(e) =>
          setForm({ ...form, role: e.target.value })
        }
        className="w-full mb-3 p-2 border rounded"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <button
        onClick={handleSignup}
        className="w-full bg-blue-600 text-white p-2 rounded"
      >
        Signup
      </button>
    </div>
  );
}
