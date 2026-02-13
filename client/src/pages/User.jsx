


// import { useEffect, useState } from "react";
// import "../styles/user.css";
// import UserSidebar from "../components/UserSidebar";

// export default function User() {
//   const currentUser = localStorage.getItem("name") || "User";

//   const [tasks, setTasks] = useState([]);
//   const [selectedTask, setSelectedTask] = useState(null);
//   const [todayWork, setTodayWork] = useState("");

//   // 🔹 Load tasks for logged-in user
//   useEffect(() => {
//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];

//     const userTasks = allTasks.filter(
//       (task) =>
//         task.username &&
//         task.username.toLowerCase() === currentUser.toLowerCase()
//     );

//     setTasks(userTasks);
//   }, [currentUser]);

//   // 📊 SUMMARY COUNTS
//   const totalTasks = tasks.length;

//   const completedTasks = tasks.filter(
//     (task) => task.status === "Completed"
//   ).length;

//   const pendingTasks = tasks.filter(
//     (task) => task.status !== "Completed"
//   ).length;

 

//   // 🔹 Submit daily progress
//   const submitProgress = () => {
//     if (!todayWork.trim()) return;

//     const updatedTasks = [...tasks];
//     const task = updatedTasks[selectedTask.index];

//     const day = (task.progressLogs?.length || 0) + 1;

//     const newLog = {
//       day,
//       work: todayWork,
//       date: new Date().toLocaleDateString(),
//     };

//     task.progressLogs = [...(task.progressLogs || []), newLog];

//     // 🔴 Auto status logic
//     if (day >= task.deadline) {
//       task.status = "Completed";
//     } else {
//       task.status = "In Progress";
//     }

//     setTasks(updatedTasks);
//     syncWithAdmin(updatedTasks);

//     setTodayWork("");
//     setSelectedTask(null);
//   };

//   // 🔹 Sync back to adminTasks
//   const syncWithAdmin = (updatedUserTasks) => {
//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];

//     const merged = allTasks.map((task) => {
//       const updated = updatedUserTasks.find(
//         (t) =>
//           t.username === task.username &&
//           t.role === task.role &&
//           t.deadline === task.deadline
//       );
//       return updated || task;
//     });

//     localStorage.setItem("adminTasks", JSON.stringify(merged));
//   };

//   // 🔹 Progress %
//   const getProgress = (task) => {
//     const done = task.progressLogs?.length || 0;
//     return Math.min((done / task.deadline) * 100, 100);
//   };

//   return (
//     <div className="user-layout">
//       {/* 🔹 LEFT SIDEBAR */}
//       <UserSidebar />

//       {/* 🔹 MAIN CONTENT */}
//       <div className="user-container">
//         <h2>👋 Welcome, {currentUser}</h2>

//         {/* 📊 SUMMARY CARDS */}
//         <div className="summary-cards">
//           <div className="card total">
//             <h3>Total Tasks</h3>
//             <p>{totalTasks}</p>
//           </div>

//           <div className="card completed">
//             <h3>Completed</h3>
//             <p>{completedTasks}</p>
//           </div>

//           <div className="card pending">
//             <h3>Pending</h3>
//             <p>{pendingTasks}</p>
//           </div>
//         </div>

//         {/* 📋 TASK TABLE */}
//         <div className="user-card">
//           <h3>Your Tasks</h3>

//           {tasks.length === 0 ? (
//             <p className="no-task">No tasks assigned yet</p>
//           ) : (
//             <table>
//               <thead>
//                 <tr>
//                   <th>Task</th>
//                   <th>Deadline</th>
//                   <th>Progress</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {tasks.map((task, index) => (
//                   <tr key={index}>
//                     <td>{task.role}</td>
//                     <td>{task.deadline} days</td>

//                     <td>
//                       <div className="progress-bar">
//                         <div
//                           className="progress-fill"
//                           style={{ width: `${getProgress(task)}%` }}
//                         />
//                       </div>
//                       <small>
//                         Day {task.progressLogs?.length || 0} / {task.deadline}
//                       </small>
//                     </td>

//                     <td>
//                       <span
//                         className={`status-badge ${
//                           task.status === "Completed"
//                             ? "status-completed"
//                             : task.progressLogs?.length > task.deadline
//                             ? "status-overdue"
//                             : "status-pending"
//                         }`}
//                       >
//                         {task.status || "Pending"}
//                       </span>
//                     </td>

//                     <td>
//                       {task.status !== "Completed" && (
//                         <button
//                           className="update-btn"
//                           onClick={() =>
//                             setSelectedTask({ task, index })
//                           }
//                         >
//                           Update Today
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>

//         {/* 📝 DAILY UPDATE MODAL */}
//         {selectedTask && (
//           <div className="modal">
//             <div className="modal-box">
//               <h3>Daily Update</h3>
//               <p>
//                 <strong>Task:</strong> {selectedTask.task.role}
//               </p>

//               <textarea
//                 placeholder="What did you complete today?"
//                 value={todayWork}
//                 onChange={(e) => setTodayWork(e.target.value)}
//               />

//               <div className="modal-actions">
//                 <button onClick={submitProgress}>Submit</button>
//                 <button
//                   className="cancel"
//                   onClick={() => setSelectedTask(null)}
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* 📒 DAILY LOGS */}
//         {tasks.map(
//           (task, i) =>
//             task.progressLogs?.length > 0 && (
//               <div key={i} className="log-card">
//                 <h4>{task.role} – Daily Logs</h4>
//                 {task.progressLogs.map((log, idx) => (
//                   <p key={idx}>
//                     <strong>Day {log.day}:</strong> {log.work}
//                   </p>
//                 ))}
//               </div>
//             )
//         )}
//       </div>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import "../styles/user.css";
import UserSidebar from "../components/UserSidebar";

export default function User() {
  const currentUser = localStorage.getItem("name") || "User";
  const [tasks, setTasks] = useState([]);

  // 🔹 Load tasks for logged-in user
  useEffect(() => {
    const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];

    const userTasks = allTasks.filter(
      (task) =>
        task.username &&
        task.username.toLowerCase() === currentUser.toLowerCase()
    );

    setTasks(userTasks);
  }, [currentUser]);

  // 📊 SUMMARY COUNTS
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // 🔹 Task progress %
  const getProgress = (task) => {
  // ✅ If task is completed, always show 100%
  if (task.status === "Completed") {
    return 100;
  }

  const done = task.progressLogs?.length || 0;
  const deadline = parseInt(task.deadline, 10);

  if (!deadline || deadline === 0) return 0;

  return Math.min((done / deadline) * 100, 100);
};


  // 🔹 Overall progress %
  const overallProgress =
    totalTasks === 0
      ? 0
      : Math.round(
          tasks.reduce((sum, task) => sum + getProgress(task), 0) / totalTasks
        );

  return (
    <div className="user-layout">
      {/* 🔹 SIDEBAR */}
      <UserSidebar />

      {/* 🔹 MAIN CONTENT */}
      <div className="user-container">
        <h2>👋 Welcome, {currentUser}</h2>

        {/* 📊 SUMMARY CARDS */}
        <div className="summary-cards">
          <div className="card total">
            <h3>Total Tasks</h3>
            <p>{totalTasks}</p>
          </div>

          <div className="card completed">
            <h3>Completed</h3>
            <p>{completedTasks}</p>
          </div>

          <div className="card pending">
            <h3>Pending</h3>
            <p>{pendingTasks}</p>
          </div>

          <div className="card progress">
            <h3>Overall Progress</h3>
            <p>{overallProgress}%</p>
          </div>
        </div>

        {/* 📋 TASK TABLE */}
        <div className="user-card">
          <h3>Your Tasks</h3>

          {tasks.length === 0 ? (
            <p className="no-task">No tasks assigned yet</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Deadline</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task, index) => {
                  const percent = Math.round(getProgress(task));

                  return (
                    <tr key={index}>
                      <td>{task.role}</td>
                      <td>{task.deadline} days</td>

                      <td>
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <small>{percent}% completed</small>
                      </td>

                      <td>
                        <span
                          className={`status-badge ${
                            task.status === "Completed"
                              ? "status-completed"
                              : "status-pending"
                          }`}
                        >
                          {task.status || "Pending"}
                        </span>
                      </td>

                      {/* ✅ READ-ONLY ACTION */}
                      <td>
                        <span className="percent-badge">
                          {percent}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
