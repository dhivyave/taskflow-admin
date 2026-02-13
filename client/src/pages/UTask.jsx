


// import React, { useEffect, useState } from "react";
// import UserSidebar from "../components/UserSidebar";
// import "../styles/UTask.css";

// export default function UTask() {
//   const user = JSON.parse(localStorage.getItem("authUser"));
//   const currentUser = user?.name?.toLowerCase() || "";

//   const [tasks, setTasks] = useState([]);
//   const [completedTasks, setCompletedTasks] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [updateText, setUpdateText] = useState("");

//   // ✅ HELPER: Refresh both task lists from localStorage
//   const refreshTaskLists = () => {
//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
//     const userTasks = allTasks.filter(t => t.username === currentUser);
    
//     const activeTasks = userTasks.filter(task => task.status !== "Completed");
//     const compTasks = userTasks.filter(task => task.status === "Completed");
    
//     setTasks(activeTasks);
//     setCompletedTasks(compTasks);
//   };

//   /* Load tasks */
//   useEffect(() => {
//     refreshTaskLists();
//   }, [currentUser]);

//   const getDeadline = d => parseInt(d, 10) || 0;

//   const getProgress = task => {
//     if (task.status === "Completed") return 100;
//     const deadline = getDeadline(task.deadline);
//     if (!deadline) return 0;
//     const done = task.progressLogs?.length || 0;
//     return Math.min(Math.round((done / deadline) * 100), 100);
//   };

//   const saveUpdate = index => {
//     if (!updateText.trim()) return;

//     const updatedTasks = [...tasks];
//     const task = updatedTasks[index];

//     const today = new Date().toLocaleDateString();
//     const alreadyUpdatedToday = task.progressLogs?.some(
//       log => log.date === today
//     );

//     if (alreadyUpdatedToday) {
//       alert("You already updated your task today ✅");
//       return;
//     }

//     const day = (task.progressLogs?.length || 0) + 1;
//     const newLog = {
//       day,
//       work: updateText,
//       date: today,
//     };

//     task.progressLogs = [...(task.progressLogs || []), newLog];
//     task.status = day >= parseInt(task.deadline) ? "Completed" : "In Progress";

//     // ✅ FIXED: Update localStorage AND refresh lists
//     syncWithAdmin(updatedTasks);
//     refreshTaskLists();
//     setUpdateText("");
//     setActiveIndex(null);
//   };

//   const handleComplete = index => {
//     const updatedTasks = [...tasks];
//     const task = updatedTasks[index];
    
//     task.status = "Completed";
//     task.progressLogs = task.progressLogs || [];
//     task.progressLogs.push({
//       day: (task.progressLogs?.length || 0) + 1,
//       work: "Task completed ahead of schedule ✅",
//       date: new Date().toLocaleDateString(),
//     });
    
//     // ✅ FIXED: Update localStorage AND refresh lists
//     syncWithAdmin(updatedTasks);
//     refreshTaskLists();
//   };

//   const handleDelete = (taskId) => {
//     if (window.confirm("Delete this task?")) {
//       const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
//       const updatedAllTasks = allTasks.filter(task => task.id !== taskId);
//       localStorage.setItem("adminTasks", JSON.stringify(updatedAllTasks));
      
//       // ✅ Refresh both lists
//       refreshTaskLists();
//     }
//   };

//   const syncWithAdmin = updatedUserTasks => {
//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
//     const updatedAllTasks = allTasks.map(task => {
//       const updatedTask = updatedUserTasks.find(t => t.id === task.id);
//       return updatedTask || task;
//     });
//     localStorage.setItem("adminTasks", JSON.stringify(updatedAllTasks));
//   };

//   return (
//     <div className="user-layout">
//       <UserSidebar />

//       <main className="utask-container">
//         <h1>📝 My Tasks</h1>

//         {/* Active Tasks Table */}
//         {tasks.length > 0 && (
//           <div className="table-wrapper">
//             <h2 className="section-title">⏳ Active Tasks</h2>
//             <table className="utask-table">
//               <thead>
//                 <tr>
//                   <th>Task</th>
//                   <th>Progress</th>
//                   <th>Status</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {tasks.map((task, index) => {
//                   const progress = getProgress(task);

//                   return (
//                     <React.Fragment key={task.id}>
//                       <tr className="task-row">
//                         <td className="task-name">
//                           {task.role || task.task || 'Unnamed Task'}
//                         </td>
//                         <td>
//                           <div className="progress-container">
//                             <div className="progress-bar">
//                               <div
//                                 className="progress-fill"
//                                 style={{ width: `${progress}%` }}
//                               />
//                             </div>
//                             <span className="progress-text">{progress}%</span>
//                           </div>
//                         </td>
//                         <td>
//                           <span
//                             className={`status-badge status-${task.status
//                               .replace(" ", "-")
//                               .toLowerCase()}`}
//                           >
//                             {task.status}
//                           </span>
//                         </td>
//                         <td className="action-buttons">
//                           <button
//                             className="complete-btn"
//                             onClick={() => handleComplete(index)}
//                           >
//                             ✅ Complete
//                           </button>
//                           <button
//                             className="update-btn"
//                             onClick={() => setActiveIndex(index)}
//                           >
//                             📝 Update
//                           </button>
//                           <button
//                             className="delete-btn"
//                             onClick={() => handleDelete(task.id)}
//                           >
//                             🗑️ Delete
//                           </button>
//                         </td>
//                       </tr>

//                       {activeIndex === index && (
//                         <tr className="update-row">
//                           <td colSpan="4">
//                             <div className="update-box">
//                               <textarea
//                                 value={updateText}
//                                 onChange={e => setUpdateText(e.target.value)}
//                                 placeholder="What did you complete today?"
//                                 rows={3}
//                               />
//                               <div className="update-actions">
//                                 <button
//                                   className="save-btn"
//                                   onClick={() => saveUpdate(index)}
//                                 >
//                                   💾 Save Update
//                                 </button>
//                                 <button
//                                   className="cancel-btn"
//                                   onClick={() => setActiveIndex(null)}
//                                 >
//                                   ✕ Cancel
//                                 </button>
//                               </div>
//                             </div>
//                           </td>
//                         </tr>
//                       )}
//                     </React.Fragment>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {/* Completed Tasks Section */}
//         {completedTasks.length > 0 && (
//           <div className="completed-section">
//             <h2 className="section-title">✅ Completed Tasks</h2>
//             <div className="completed-list">
//               {completedTasks.map((task) => (
//                 <div key={task.id} className="completed-task-card">
//                   <div className="task-info">
//                     <h3>{task.role || task.task || 'Unnamed Task'}</h3>
//                     <span className="completed-badge">100% Complete</span>
//                   </div>
//                   <button
//                     className="delete-completed-btn"
//                     onClick={() => handleDelete(task.id)}
//                   >
//                     🗑️ Remove
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {tasks.length === 0 && completedTasks.length === 0 && (
//           <p className="no-task">No tasks assigned</p>
//         )}
//       </main>
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import UserSidebar from "../components/UserSidebar";
// import "../styles/UTask.css";

// export default function UTask() {
//   const user = JSON.parse(localStorage.getItem("authUser"));
//   const currentUser = user?.name?.toLowerCase() || "";

//   const [tasks, setTasks] = useState([]);
//   const [completedTasks, setCompletedTasks] = useState([]);
//   const [activeTaskId, setActiveTaskId] = useState(null);
//   const [updateText, setUpdateText] = useState("");

//   // 🔁 REFRESH USER TASKS
//   const refreshTaskLists = () => {
//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];

//     const userTasks = allTasks.filter(
//       t => t.username === currentUser
//     );

//     setTasks(userTasks.filter(t => t.status !== "Completed"));
//     setCompletedTasks(userTasks.filter(t => t.status === "Completed"));
//   };

//   useEffect(() => {
//     refreshTaskLists();
//   }, [currentUser]);

//   // 📈 PROGRESS
//   const getProgress = task => {
//     if (task.status === "Completed") return 100;
//     const deadline = parseInt(task.deadline, 10) || 0;
//     const done = task.progressLogs?.length || 0;
//     return deadline ? Math.min(Math.round((done / deadline) * 100), 100) : 0;
//   };

//   // ✅ UPDATE TASK (NO DUPLICATE)
//   const saveUpdate = taskId => {
//     if (!updateText.trim()) return;

//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
//     const today = new Date().toLocaleDateString();

//     const updatedAllTasks = allTasks.map(task => {
//       if (task.id !== taskId) return task;

//       const logs = task.progressLogs || [];
//       if (logs.some(log => log.date === today)) {
//         alert("You already updated today ✅");
//         return task;
//       }

//       const newLogs = [
//         ...logs,
//         {
//           day: logs.length + 1,
//           work: updateText,
//           date: today
//         }
//       ];

//       return {
//         ...task,
//         progressLogs: newLogs,
//         status:
//           newLogs.length >= parseInt(task.deadline)
//             ? "Completed"
//             : "In Progress"
//       };
//     });

//     localStorage.setItem("adminTasks", JSON.stringify(updatedAllTasks));
//     setUpdateText("");
//     setActiveTaskId(null);
//     refreshTaskLists();
//   };

//   // ✅ COMPLETE TASK
//   const handleComplete = taskId => {
//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];

//     const updatedAllTasks = allTasks.map(task =>
//       task.id === taskId
//         ? {
//             ...task,
//             status: "Completed",
//             progressLogs: [
//               ...(task.progressLogs || []),
//               {
//                 day: (task.progressLogs?.length || 0) + 1,
//                 work: "Task completed ✅",
//                 date: new Date().toLocaleDateString()
//               }
//             ]
//           }
//         : task
//     );

//     localStorage.setItem("adminTasks", JSON.stringify(updatedAllTasks));
//     refreshTaskLists();
//   };

//   // 🗑️ DELETE ONLY THIS TASK
//   const handleDelete = taskId => {
//     if (!window.confirm("Delete this task?")) return;

//     const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
//     const updatedAllTasks = allTasks.filter(t => t.id !== taskId);

//     localStorage.setItem("adminTasks", JSON.stringify(updatedAllTasks));
//     refreshTaskLists();
//   };

//   return (
//     <div className="user-layout">
//       <UserSidebar />

//       <main className="utask-container">
//         <h1>📝 My Tasks</h1>

//         {tasks.length > 0 && (
//           <table className="utask-table">
//             <thead>
//               <tr>
//                 <th>Task</th>
//                 <th>Progress</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {tasks.map(task => {
//                 const progress = getProgress(task);

//                 return (
//                   <React.Fragment key={task.id}>
//                     <tr>
//                       <td>{task.role}</td>
//                       <td>{progress}%</td>
//                       <td>{task.status}</td>
//                       <td>
//                         <button onClick={() => handleComplete(task.id)}>
//                           ✅ Complete
//                         </button>
//                         <button onClick={() => setActiveTaskId(task.id)}>
//                           📝 Update
//                         </button>
//                         <button onClick={() => handleDelete(task.id)}>
//                           🗑️ Delete
//                         </button>
//                       </td>
//                     </tr>

//                     {activeTaskId === task.id && (
//                       <tr>
//                         <td colSpan="4">
//                           <textarea
//                             value={updateText}
//                             onChange={e => setUpdateText(e.target.value)}
//                             placeholder="Today's update"
//                           />
//                           <button onClick={() => saveUpdate(task.id)}>
//                             💾 Save
//                           </button>
//                         </td>
//                       </tr>
//                     )}
//                   </React.Fragment>
//                 );
//               })}
//             </tbody>
//           </table>
//         )}

//         {completedTasks.length > 0 && (
//           <div>
//             <h2>✅ Completed</h2>
//             {completedTasks.map(task => (
//               <div key={task.id}>
//                 {task.role}
//                 <button onClick={() => handleDelete(task.id)}>🗑️</button>
//               </div>
//             ))}
//           </div>
//         )}

//         {tasks.length === 0 && completedTasks.length === 0 && (
//           <p>No tasks assigned</p>
//         )}
//       </main>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import UserSidebar from "../components/UserSidebar";
import "../styles/UTask.css";

export default function UTask() {
  const user = JSON.parse(localStorage.getItem("authUser"));
  const currentUser = user?.name?.toLowerCase() || "";

  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [updateText, setUpdateText] = useState("");

  // 🔄 Refresh tasks
  const refreshTaskLists = () => {
    const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
    const userTasks = allTasks.filter(
      t => t.username?.toLowerCase() === currentUser
    );

    setTasks(userTasks.filter(t => t.status !== "Completed"));
    setCompletedTasks(userTasks.filter(t => t.status === "Completed"));
  };

  useEffect(() => {
    refreshTaskLists();
  }, [currentUser]);

  // 📊 Progress calculation
  const getProgress = task => {
    const total = parseInt(task.deadline, 10) || 0;
    const done = task.progressLogs?.length || 0;
    return total ? Math.min(Math.round((done / total) * 100), 100) : 0;
  };

  // 💾 Save update
  const saveUpdate = () => {
    if (!updateText.trim() || !selectedTask) return;

    const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];

    const updatedTasks = allTasks.map(task =>
      task.id === selectedTask.id
        ? {
            ...task,
            status: "In Progress",
            progressLogs: [
              ...(task.progressLogs || []),
              {
                step: (task.progressLogs?.length || 0) + 1,
                work: updateText,
                date: new Date().toLocaleString()
              }
            ]
          }
        : task
    );

    localStorage.setItem("adminTasks", JSON.stringify(updatedTasks));

    // 🔄 Update selected task instantly
    const updatedSelected = updatedTasks.find(
      t => t.id === selectedTask.id
    );

    setSelectedTask(updatedSelected);
    setUpdateText("");
    refreshTaskLists();
  };

  // ✅ Complete task
  const completeTask = taskId => {
    const allTasks = JSON.parse(localStorage.getItem("adminTasks")) || [];

    const updatedTasks = allTasks.map(task =>
      task.id === taskId
        ? { ...task, status: "Completed" }
        : task
    );

    localStorage.setItem("adminTasks", JSON.stringify(updatedTasks));
    setSelectedTask(null);
    refreshTaskLists();
  };

  return (
    <div className="utask-layout">
      <UserSidebar />

      <div className="utask-main">
        {/* HEADER */}
        <div className="utask-header">
          <h2>📝 My Tasks</h2>
        </div>

        {/* CONTENT */}
        <div className="utask-wrapper">

          {/* TASK LIST */}
          <div className="task-card">
            <table>
              <thead>
                <tr>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {tasks.length === 0 && (
                  <tr>
                    <td colSpan="3" className="empty-text">
                      No active tasks
                    </td>
                  </tr>
                )}

                {tasks.map(task => (
                  <tr key={task.id}>
                    <td>{getProgress(task)}%</td>
                    <td>
                      <span className="status inprogress">
                        {task.status}
                      </span>
                    </td>
                    <td className="action-col">
                      <button
                        className="btn btn-update"
                        onClick={() => setSelectedTask(task)}
                      >
                        View / Update
                      </button>

                      <button
                        className="btn btn-complete"
                        onClick={() => completeTask(task.id)}
                      >
                        Complete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* UPDATE SECTION */}
          {selectedTask && (
            <div className="history-card">
              <h3>📌 Task Updates</h3>

              <table className="history-table">
                <thead>
                  <tr>
                    <th>Update</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedTask.progressLogs?.length === 0 && (
                    <tr>
                      <td colSpan="2" className="empty-text">
                        No updates yet
                      </td>
                    </tr>
                  )}

                  {selectedTask.progressLogs?.map((log, i) => (
                    <tr key={i}>
                      <td>{log.work}</td>
                      <td>{log.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <textarea
                value={updateText}
                onChange={e => setUpdateText(e.target.value)}
                placeholder="Enter your update..."
              />

              <button
                className="btn btn-update save-btn"
                onClick={saveUpdate}
              >
                Save Update
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
