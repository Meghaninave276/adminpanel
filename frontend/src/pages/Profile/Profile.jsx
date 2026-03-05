import React, { useEffect, useState } from "react";
import api from "../../api/api";

export default function Profile() {
  const [currentuser, setCurrentuser] = useState({
    _id: "",
    email: "",
    name: "",
    phone: "",
    address: "",
    education: "",
    age: "",
    exp: "",
    role: "",
  });

  useEffect(() => {
    getCurrentUser();
  }, []);

  const getCurrentUser = async () => {
    try {
      const res = await api.get("/auth/currentuser");

      if (res.data.status) {
        setCurrentuser(res.data.user);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleProfileUpdate = async () => {
    try {
      const res = await api.put("/user/updateprofile", {
        ...currentuser,
      });

      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-3xl">
      <h2 className="text-center text-2xl font-bold mb-4">
        Profile
      </h2>

      <input
        type="email"
        value={currentuser.email}
        disabled
      />

      <input
        type="text"
        value={currentuser.name}
        onChange={(e) =>
          setCurrentuser({
            ...currentuser,
            name: e.target.value,
          })
        }
      />

      <button onClick={handleProfileUpdate}>
        Update Profile
      </button>
    </div>
  );
}