

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../components/Sidebar";
// import "../styles/admin.css";

// const Admin = () => {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   const [totalUsers, setTotalUsers] = useState(0);
//   const [tasksAssigned, setTasksAssigned] = useState(0);
//   const [completedTasks, setCompletedTasks] = useState(0);
//   const [progress, setProgress] = useState(0);
//   const [projectTitle, setProjectTitle] = useState("");

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     if (!token || !user || user.role !== "admin") {
//       navigate("/admin", { replace: true });
//     }

//     loadDashboardData();
//     window.addEventListener("storage", loadDashboardData);

//     return () => {
//       window.removeEventListener("storage", loadDashboardData);
//     };
//   }, [navigate]);

//  const loadDashboardData = () => {
//   const users = JSON.parse(localStorage.getItem("users")) || [];
//   const tasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
//   const title = localStorage.getItem("projectTitle") || "No Project";

//   const completed = tasks.filter(
//     t => t.status === "Completed"
//   ).length;

//   const percentage =
//     tasks.length === 0
//       ? 0
//       : Math.round((completed / tasks.length) * 100);

//   setTotalUsers(users.length);
//   setTasksAssigned(tasks.length);
//   setCompletedTasks(completed);
//   setProgress(percentage);
//   setProjectTitle(title);

//  // ✅ MOVE PROJECT TO HISTORY (WITH USER DETAILS)
// if (percentage === 100 && tasks.length > 0) {
//   const history =
//     JSON.parse(localStorage.getItem("projectHistory")) || [];

//   // extract unique users & emails from tasks

// const userNames = [];
// const emails = [];
// console.log("USERS FROM STORAGE:", users);
// console.log("TASKS FROM STORAGE:", tasks);

// tasks.forEach(task => {
//   const matchedUser = users.find(
//     u => u.id === task.userId
//   );

//   if (matchedUser) {
//     if (!userNames.includes(matchedUser.name)) {
//       userNames.push(matchedUser.name);
//     }
//     if (!emails.includes(matchedUser.email)) {
//       emails.push(matchedUser.email);
//     }
//   }
// });


  

//   const completedProject = {
//     projectTitle: title,
//     users: userNames,          // ✅ now exists
//     emails: emails,            // ✅ now exists
//     totalTasks: tasks.length,  // ✅ now exists
//     status: "Completed",
//     completedOn: new Date().toLocaleDateString()
//   };

//   history.push(completedProject);

//   localStorage.setItem(
//     "projectHistory",
//     JSON.stringify(history)
//   );

//   localStorage.removeItem("adminTasks");

//   alert("🎉 Project completed and moved to history!");
// }
//  }


//   return (
//     <div className="admin-layout">
//       <Sidebar />

//       <main className="main-content">
//         <header className="topbar">
//           <h1>Admin Dashboard</h1>
//           <p>Welcome, {user?.name}</p>
//           <h2 className="project-title">
//             📌 Project: <span>{projectTitle}</span>
//           </h2>
//         </header>

//         <section className="stats-row">
//           <div className="stat-card orange">
//             <h3>Total Users</h3>
//             <p>{totalUsers}</p>
//           </div>

//           <div className="stat-card blue">
//             <h3>Tasks Assigned</h3>
//             <p>{tasksAssigned}</p>
//           </div>

//           <div className="stat-card green">
//             <h3>Completed Tasks</h3>
//             <p>{completedTasks}</p>
//           </div>
//         </section>

//         <section className="progress-card">
//           <h3>📈 Project Progress</h3>
//           <p>{progress}%</p>

//           <div className="progress-bar">
//             <div
//               className="progress-fill"
//               style={{ width: `${progress}%` }}
//             />
//           </div>
//         </section>

//         <section className="panel">
//           <h2>Admin Actions</h2>
//           <ul>
//             <li>✔ View all users</li>
//             <li>✔ Assign tasks</li>
//             <li>✔ Monitor progress</li>
//             <li>✔ Auto project completion</li>
//           </ul>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default Admin;




import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/admin.css";

const Admin = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [totalUsers, setTotalUsers] = useState(0);
  const [tasksAssigned, setTasksAssigned] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [progress, setProgress] = useState(0);
  const [projectTitle, setProjectTitle] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token || !user || user.role !== "admin") {
      navigate("/admin", { replace: true });
    }

    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const tasks = JSON.parse(localStorage.getItem("adminTasks")) || [];
    const title = localStorage.getItem("projectTitle") || "No Project";

    const completed = tasks.filter(
      t => t.status === "Completed"
    ).length;

    const percentage =
      tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    setTotalUsers(users.length);
    setTasksAssigned(tasks.length);
    setCompletedTasks(completed);
    setProgress(percentage);
    setProjectTitle(title);

    // ✅ SAVE PROJECT ONLY ONCE
    if (percentage === 100 && tasks.length > 0) {
      const history =
        JSON.parse(localStorage.getItem("projectHistory")) || [];

      const alreadySaved = history.some(
        h => h.projectTitle === title
      );

      if (!alreadySaved) {
        const completedProject = {
          projectTitle: title,
          totalTasks: tasks.length,
          status: "Completed",
          completedOn: new Date().toLocaleString()
        };

        history.push(completedProject);
        localStorage.setItem(
          "projectHistory",
          JSON.stringify(history)
        );

        // clear tasks so it won’t save again
        localStorage.removeItem("adminTasks");

        alert("🎉 Project completed and saved to history!");
      }
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name}</p>
          <h2 className="project-title">
            📌 Project: <span>{projectTitle}</span>
          </h2>
        </header>

        <section className="stats-row">
          <div className="stat-card orange">
            <h3>Total Users</h3>
            <p>{totalUsers}</p>
          </div>

          <div className="stat-card blue">
            <h3>Tasks Assigned</h3>
            <p>{tasksAssigned}</p>
          </div>

          <div className="stat-card green">
            <h3>Completed Tasks</h3>
            <p>{completedTasks}</p>
          </div>
        </section>

        <section className="progress-card">
          <h3>📈 Project Progress</h3>
          <p>{progress}%</p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
           <section className="panel">
           <h2>Admin Actions</h2>
          <ul>
             <li>✔ View all users</li>
             <li>✔ Assign tasks</li>
            <li>✔ Monitor progress</li>
           <li>✔ Auto project completion</li>
           </ul>
        </section>
        </section>
      </main>
    </div>
  );
};

export default Admin;
