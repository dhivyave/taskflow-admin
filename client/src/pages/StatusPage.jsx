

// import { useEffect, useState } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   ResponsiveContainer,
// } from "recharts";

// import UserSidebar from "../components/UserSidebar";
// import "../styles/StatusPage.css";

// export default function StatusPage() {
//   const currentUser = localStorage.getItem("name") || "User";
//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     const allTasks =
//       JSON.parse(localStorage.getItem("adminTasks")) || [];

//     const userTasks = allTasks.filter(
//       (t) =>
//         t.username &&
//         t.username.toLowerCase() ===
//           currentUser.toLowerCase()
//     );

//     setTasks(userTasks);
//   }, [currentUser]);

//   /* ================= SUMMARY ================= */
//   const completed = tasks.filter(
//     (t) => t.status === "Completed"
//   ).length;

//   const pending = tasks.filter(
//     (t) => t.status === "In Progress"
//   ).length;

//   const overdue = tasks.filter(
//     (t) =>
//       t.status !== "Completed" &&
//       (t.progressLogs?.length || 0) >
//         parseInt(t.deadline || 0)
//   ).length;

//   const chartData = [
//     { name: "Completed", value: completed },
//     { name: "Pending", value: pending },
//     { name: "Overdue", value: overdue },
//   ];

//   /* ================= ALL LOGS ================= */
//   const allLogs = tasks.flatMap(
//     (t) => t.progressLogs || []
//   );

//   /* ================= MOTIVATION ================= */
//   const getMotivation = () => {
//     if (completed === tasks.length && tasks.length > 0)
//       return "🏁 Amazing! You finished everything!";
//     if (overdue > 0)
//       return "⚠️ Try updating your tasks daily";
//     if (pending > 0 && overdue === 0)
//       return "🔥 Great job! You’re ahead of schedule";
//     return "📌 Start updating tasks to build a streak!";
//   };

//   /* ================= WEEKLY PROGRESS ================= */
//   const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

//   const weeklyProgress = weekDays.map((day) => {
//     const count = allLogs.filter((log) => {
//       const d = new Date(log.date);
//       return (
//         d.toLocaleDateString("en-US", { weekday: "short" }) ===
//         day
//       );
//     }).length;

//     return { day, count };
//   });

//   /* ================= STREAK ================= */
//   const getStreak = () => {
//     const dates = [
//       ...new Set(
//         allLogs.map((l) =>
//           new Date(l.date).toDateString()
//         )
//       ),
//     ].sort((a, b) => new Date(b) - new Date(a));

//     let streak = 0;
//     let today = new Date();

//     for (let d of dates) {
//       if (
//         new Date(d).toDateString() ===
//         today.toDateString()
//       ) {
//         streak++;
//         today.setDate(today.getDate() - 1);
//       } else {
//         break;
//       }
//     }
//     return streak;
//   };

//   const streak = getStreak();

//   /* ================= RECENT ================= */
//   const recentLogs = allLogs.slice(-5).reverse();

//   return (
//     <div className="status-layout">
//       <UserSidebar />

//       <main className="status-content">
//         <h2>📊 Task Status Overview</h2>

//         {/* SUMMARY */}
//         <div className="status-cards">
//           <div className="s-card completed">
//             <h3>{completed}</h3>
//             <p>Completed</p>
//           </div>
//           <div className="s-card pending">
//             <h3>{pending}</h3>
//             <p>In Progress</p>
//           </div>
//           <div className="s-card overdue">
//             <h3>{overdue}</h3>
//             <p>Overdue</p>
//           </div>
//         </div>

//         {/* CHART */}
//         <div className="chart-card">
//           <ResponsiveContainer width="100%" height={260}>
//             <BarChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="name" />
//               <YAxis allowDecimals={false} />
//               <Tooltip />
//               <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* MOTIVATION */}
//         <div className="motivation-card">
//           {getMotivation()}
//         </div>

//         {/* STREAK */}
//         <div className="streak-card">
//           🔥 Update Streak: <strong>{streak} Days</strong>
//         </div>

//         {/* WEEKLY PROGRESS */}
//         <div className="weekly-card">
//           <h3>📅 Weekly Progress</h3>
//           <div className="week-bars">
//             {weeklyProgress.map((d, i) => (
//               <div key={i} className="week-day">
//                 <span>{d.day}</span>
//                 <div className="bar">
//                   <div
//                     className="fill"
//                     style={{
//                       width: `${Math.min(d.count * 20, 100)}%`,
//                     }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* RECENT ACTIVITY */}
//         <div className="activity-card">
//           <h3>🕒 Recent Activity</h3>
//           {recentLogs.length === 0 ? (
//             <p className="muted">No updates yet</p>
//           ) : (
//             <ul>
//               {recentLogs.map((log, i) => (
//                 <li key={i}>
//                   Day {log.day}: {log.work}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import UserSidebar from "../components/UserSidebar";
import "../styles/StatusPage.css";

export default function StatusPage() {
  const currentUser = localStorage.getItem("name") || "User";
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const allTasks =
      JSON.parse(localStorage.getItem("adminTasks")) || [];

    const userTasks = allTasks.filter(
      (t) =>
        t.username &&
        t.username.toLowerCase() ===
          currentUser.toLowerCase()
    );

    setTasks(userTasks);
  }, [currentUser]);

  /* ================= SUMMARY ================= */
  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;

  const overdue = tasks.filter(
    (t) =>
      t.status !== "Completed" &&
      (t.progressLogs?.length || 0) >
        parseInt(t.deadline || 0)
  ).length;

  const chartData = [
    { name: "Completed", value: completed },
    { name: "In Progress", value: pending },
    { name: "Overdue", value: overdue },
  ];

  /* ================= ALL LOGS ================= */
  const allLogs = tasks.flatMap(
    (t) => t.progressLogs || []
  );

  /* ✅ REMOVE DUPLICATE LOGS */
  const uniqueLogs = allLogs.filter(
    (log, index, self) =>
      index ===
      self.findIndex(
        (l) =>
          l.date === log.date &&
          l.work === log.work
      )
  );

  /* ================= MOTIVATION ================= */
  const getMotivation = () => {
    if (completed === tasks.length && tasks.length > 0)
      return "🏁 Amazing! You finished everything!";
    if (overdue > 0)
      return "⚠️ Try updating your tasks daily";
    if (pending > 0 && overdue === 0)
      return "🔥 Great job! You’re ahead of schedule";
    return "📌 Start updating tasks to build a streak!";
  };

  /* ================= WEEKLY PROGRESS ================= */
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const weeklyProgress = weekDays.map((day) => {
    const count = uniqueLogs.filter((log) => {
      const d = new Date(log.date);
      return (
        d.toLocaleDateString("en-US", {
          weekday: "short",
        }) === day
      );
    }).length;

    return { day, count };
  });

  /* ================= STREAK ================= */
  const getStreak = () => {
    const dates = [
      ...new Set(
        uniqueLogs.map((l) =>
          new Date(l.date).toDateString()
        )
      ),
    ].sort((a, b) => new Date(b) - new Date(a));

    let streak = 0;
    let today = new Date();

    for (let d of dates) {
      if (
        new Date(d).toDateString() ===
        today.toDateString()
      ) {
        streak++;
        today.setDate(today.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  };

  const streak = getStreak();

  /* ================= RECENT ================= */
  const recentLogs = uniqueLogs.slice(-5).reverse();

  return (
    <div className="status-layout">
      <UserSidebar />

      <main className="status-content">
        <h2>📊 Task Status Overview</h2>

        {/* SUMMARY */}
        <div className="status-cards">
          <div className="s-card completed">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
          <div className="s-card pending">
            <h3>{pending}</h3>
            <p>In Progress</p>
          </div>
          <div className="s-card overdue">
            <h3>{overdue}</h3>
            <p>Overdue</p>
          </div>
        </div>

        {/* CHART */}
        <div className="chart-card">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#3b82f6"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* MOTIVATION */}
        <div className="motivation-card">
          {getMotivation()}
        </div>

        {/* STREAK */}
        <div className="streak-card">
          🔥 Update Streak: <strong>{streak} Days</strong>
        </div>

        {/* WEEKLY PROGRESS */}
        <div className="weekly-card">
          <h3>📅 Weekly Progress</h3>
          <div className="week-bars">
            {weeklyProgress.map((d, i) => (
              <div key={i} className="week-day">
                <span>{d.day}</span>
                <div className="bar">
                  <div
                    className="fill"
                    style={{
                      width: `${Math.min(d.count * 20, 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT ACTIVITY */}
        <div className="activity-card">
          <h3>🕒 Recent Activity</h3>
          {recentLogs.length === 0 ? (
            <p className="muted">No updates yet</p>
          ) : (
            <ul>
              {recentLogs.map((log, i) => (
                <li key={i}>
                  Day {log.day}: {log.work}
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
