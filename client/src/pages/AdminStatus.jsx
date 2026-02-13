import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import AdminSidebar from "../components/Sidebar";
import "../styles/AdminStatus.css";

export default function AdminStatus() {
  const [tasks, setTasks] = useState([]);

  // useEffect(() => {
  //   const allTasks =
  //     JSON.parse(localStorage.getItem("adminTasks")) || [];
  //   setTasks(allTasks);
  // }, []);
  // Add this to AdminStatus.jsx useEffect:
useEffect(() => {
  const refreshTasks = () => {
    const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
    setTasks(allTasks);
  };
  
  refreshTasks();
  
  // ✅ Real-time listener for localStorage changes
  const handleStorageChange = () => refreshTasks();
  window.addEventListener('storage', handleStorageChange);
  
  return () => window.removeEventListener('storage', handleStorageChange);
}, []);


  /* 🔹 USERS */
  const users = [...new Set(tasks.map((t) => t.username))];

  /* 🔹 BAR CHART DATA (per user) */
  const chartData = users.map((user) => {
    const userTasks = tasks.filter(
      (t) => t.username === user
    );

    return {
      name: user,
      Completed: userTasks.filter(
        (t) => t.status === "Completed"
      ).length,
      Pending: userTasks.filter(
        (t) => t.status !== "Completed"
      ).length,
    };
  });

  /* 🔹 PIE CHART DATA (overall) */
  const pieData = [
    {
      name: "Completed",
      value: tasks.filter(
        (t) => t.status === "Completed"
      ).length,
    },
    {
      name: "Pending",
      value: tasks.filter(
        (t) => t.status === "In Progress"
      ).length,
    },
    {
      name: "Overdue",
      value: tasks.filter(
        (t) =>
          t.status !== "Completed" &&
          (t.progressLogs?.length || 0) >
            parseInt(t.deadline || 0)
      ).length,
    },
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  /* 🔹 GROUP UPDATES BY USER */
  const updatesByUser = users.map((user) => {
    const userLogs = tasks
      .filter((t) => t.username === user)
      .flatMap((t) => t.progressLogs || []);

    return {
      user,
      logs: userLogs,
    };
  });

  /* 🔹 USERS WITH NO UPDATES */
  const missedUsers = updatesByUser.filter(
    (u) => u.logs.length === 0
  );

  return (
    <div className="admin-status-layout">
      <AdminSidebar />

      <main className="admin-status-content">
        <h1>📊 Admin Task Status</h1>

        {/* 🔹 ALERT */}
        {missedUsers.length > 0 && (
          <div className="admin-alert">
            🚨 Users missed updates:
            {missedUsers.map((u) => (
              <span key={u.user}> {u.user}</span>
            ))}
          </div>
        )}

        {/* 🔹 CHARTS ROW */}
        <div className="charts-row">
          {/* BAR CHART */}
          <div className="chart-card">
            <h3>👥 User Task Overview</h3>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="Completed"
                  fill="#22c55e"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="Pending"
                  fill="#facc15"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* PIE CHART */}
          <div className="chart-card">
            <h3>📈 Overall Status</h3>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🔹 USER UPDATES */}
        <div className="updates-section">
          <h3>📌 Daily User Updates</h3>

          {updatesByUser.map((u, i) => (
            <div key={i} className="user-update-card">
              <h4>👤 {u.user}</h4>

              {u.logs.length === 0 ? (
                <p className="no-update">
                  ⚠️ No updates yet
                </p>
              ) : (
                <ul>
                  {u.logs.map((log, idx) => (
                    <li key={idx}>
                      <strong>Day {log.day}:</strong>{" "}
                      {log.work}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
