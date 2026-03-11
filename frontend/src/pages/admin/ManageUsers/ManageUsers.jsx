import React, { useEffect, useState } from "react";
import AdminSidebar from "../../../components/AdminSidebar/AdminSidebar";
import { getUsers, deleteUser } from "../../../api/admin_api";


export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

const fetchUsers = async () => {
  try {
    const res = await getUsers(); // ✅ CALL the function here
    if (res.status) {
      setUsers(res.users);
    }
  } catch (err) {
    console.log(err.message);
  }
};

const handleDelete = async (id) => {
  if (!window.confirm("Are you sure to delete this user?")) return;

  try {
    const res = await deleteUser(id); // ✅ CALL the function
    alert(res.message);
    fetchUsers();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};
  return (
    <div className="flex">
      <AdminSidebar />

      <div className="ml-64 w-full p-6 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold mb-4">Manage Users</h2>

        <table className="w-full border bg-white shadow">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Email</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td className="border p-2">{user.email}</td>
                  <td className="border p-2">{user.role || "user"}</td>
                  <td className="border p-2">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center p-4">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}