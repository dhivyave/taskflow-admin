

import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "../styles/adminUsers.css";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:5000/api/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUsers(res.data);
      } catch (error) {
        console.error("Failed to fetch users", error);
      }
    };

    fetchUsers();
  }, []);
const toggleStatus = async (id) => {
  const token = localStorage.getItem("token");

  await axios.patch(
    `http://localhost:5000/api/users/${id}/status`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  setUsers((prev) =>
    prev.map((u) =>
      u._id === id ? { ...u, isActive: !u.isActive } : u
    )
  );
};

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="main-content">
        <h1>Users Management</h1>
        <p className="subtitle">Manage registered users in the system</p>

        <div className="users-card">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={`role-badge ${
                        user.role === "admin" ? "admin" : "user"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
        <td>
  <span
    className={`status ${user.isActive ? "active" : "inactive"}`}
    onClick={() => toggleStatus(user._id)}
    style={{ cursor: "pointer" }}
    title="Click to change status"
  >
    {user.isActive ? "Active" : "Inactive"}
  </span>
</td>
         
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <p className="empty">No users found</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminUsers;
