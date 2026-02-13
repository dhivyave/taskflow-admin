// // AdminTasks.jsx
// import { useState, useEffect } from "react";
// import "../styles/adminTasks.css";

// export default function AdminTasks() {
//   const [projectTitle, setProjectTitle] = useState(
//     localStorage.getItem("projectTitle") || ""
//   );("");
//   const [tasks, setTasks] = useState(() => {
//     const savedTasks = localStorage.getItem("adminTasks");
//     return savedTasks ? JSON.parse(savedTasks) : [];
//   });([]);
//   const [form, setForm] = useState({
//     username: "",
//     role: "",
//     deadline: "",
//     status: "Pending",
//   });

//   useEffect(() => {
//     localStorage.setItem("adminTasks", JSON.stringify(tasks));
//   }, [tasks]);

//   useEffect(() => {
//     localStorage.setItem("projectTitle", projectTitle);
//   }, [projectTitle]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const addTask = () => {
//     if (!form.username || !form.role || !form.deadline) return;
//     setTasks([...tasks, form]);
//     setForm({ username: "", role: "", deadline: "", status: "Pending" });
//   };

//   const deleteTask = (index) => {
//     setTasks(tasks.filter((_, i) => i !== index));
//   };

//   const updateTask = (index) => {
//     const newRole = prompt("Enter updated task (Frontend / Backend):", tasks[index].role);
//     const newDeadline = prompt("Enter updated deadline (eg: 3 days):", tasks[index].deadline);

//     if (!newRole || !newDeadline) return;

//     const updated = [...tasks];
//     updated[index] = {
//       ...updated[index],
//       role: newRole,
//       deadline: newDeadline,
//     };
//     setTasks(updated);
//   };

//   return (
//     <div className="admin-container">
//       <h2>Assign Tasks</h2>

//       <div className="project-title">
//         <label>Project Title</label>
//         <input
//           type="text"
//           placeholder="Enter project title"
//           value={projectTitle}
//           onChange={(e) => setProjectTitle(e.target.value)}
//         />
//       </div>

//       <div className="task-form">
//         <input
//           name="username"
//           placeholder="User Name (eg: Ram)"
//           value={form.username}
//           onChange={handleChange}
//         />
//         <input
//           name="role"
//           placeholder="Task (Frontend / Backend)"
//           value={form.role}
//           onChange={handleChange}
//         />
//         <input
//           name="deadline"
//           placeholder="Deadline (eg: 3 days)"
//           value={form.deadline}
//           onChange={handleChange}
//         />
//         <button onClick={addTask}>Add Task</button>
//       </div>

//       <table className="task-table">
//         <thead>
//           <tr>
//             <th>User</th>
//             <th>Task</th>
//             <th>Deadline</th>
//             <th>Status</th>
//             <th>Delete</th>
//             <th>Update</th>
//           </tr>
//         </thead>
//         <tbody>
//           {tasks.map((task, index) => (
//             <tr key={index}>
//               <td>{task.username}</td>
//               <td>{task.role}</td>
//               <td>{task.deadline}</td>
//               <td className={task.status === "Pending" ? "pending" : "completed"}>
//                 {task.status}
//               </td>
//               <td>
//                 <button className="delete-btn" onClick={() => deleteTask(index)}>
//                   Delete
//                 </button>
//               </td>
//               <td>
//                 <button className="update-btn" onClick={() => updateTask(index)}>
//                   Update
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }




import { useState, useEffect } from "react";
import "../styles/adminTasks.css";

export default function AdminTasks() {
  const [projectTitle, setProjectTitle] = useState(
    localStorage.getItem("projectTitle") || ""
  );

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("adminTasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    username: "",
    role: "",
    deadline: "",
  });

  useEffect(() => {
    localStorage.setItem("adminTasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("projectTitle", projectTitle);
  }, [projectTitle]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ ADD TASK (NO DUPLICATE)
  const addTask = () => {
    if (!form.username || !form.role || !form.deadline) return;

    const exists = tasks.some(
      t =>
        t.username.toLowerCase() === form.username.toLowerCase()
    );

    if (exists) {
      alert("❌ Task already assigned to this user");
      return;
    }

    const newTask = {
      id: Date.now(),               // ✅ UNIQUE ID
      username: form.username.toLowerCase(),
      role: form.role,
      deadline: form.deadline,
      status: "Pending",
      progressLogs: [],
    };

    setTasks(prev => [...prev, newTask]);
    setForm({ username: "", role: "", deadline: "" });
  };

  // ✅ DELETE ONLY ONE TASK
  const deleteTask = (id) => {
    const updated = tasks.filter(task => task.id !== id);
    setTasks(updated);
  };

  // ✅ UPDATE TASK SAFELY
  const updateTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const newRole = prompt(
      "Enter updated task:",
      task.role
    );
    const newDeadline = prompt(
      "Enter updated deadline:",
      task.deadline
    );

    if (!newRole || !newDeadline) return;

    const updated = tasks.map(t =>
      t.id === id
        ? { ...t, role: newRole, deadline: newDeadline }
        : t
    );

    setTasks(updated);
  };

  return (
    <div className="admin-container">
      <h2>Assign Tasks</h2>

      <div className="project-title">
        <label>Project Title</label>
        <input
          value={projectTitle}
          onChange={e => setProjectTitle(e.target.value)}
          placeholder="Enter project title"
        />
      </div>

      <div className="task-form">
        <input
          name="username"
          placeholder="User Name (Ram)"
          value={form.username}
          onChange={handleChange}
        />
        <input
          name="role"
          placeholder="Task (Frontend / Backend)"
          value={form.role}
          onChange={handleChange}
        />
        <input
          name="deadline"
          placeholder="Deadline (3 days)"
          value={form.deadline}
          onChange={handleChange}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <table className="task-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Task</th>
            <th>Deadline</th>
            <th>Status</th>
            <th>Delete</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>{task.username}</td>
              <td>{task.role}</td>
              <td>{task.deadline}</td>
              <td className={task.status === "Pending" ? "pending" : "completed"}>
                {task.status}
              </td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </td>
              <td>
                <button
                  className="update-btn"
                  onClick={() => updateTask(task.id)}
                >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

