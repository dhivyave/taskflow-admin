

// import Sidebar from "../components/Sidebar";
// import "../styles/history.css";

// const History = () => {
//   const history =
//     JSON.parse(localStorage.getItem("projectHistory")) || [];

//   return (
//     <div className="admin-layout">
//       <Sidebar />

//       <main className="main-content">
//         <header className="history-header">
//           <h1>📁 Completed Project History</h1>
//           <p>All successfully completed projects</p>
//         </header>

//         <div className="history-card">
//           {history.length === 0 ? (
//             <p className="empty-text">No completed projects yet</p>
//           ) : (
//             <table className="history-table">
//               <thead>
//                 <tr>
//                   <th>Project</th>
//                   <th>User</th>
//                   <th>Email</th>
//                   <th>Total Tasks</th>
//                   <th>Status</th>
//                   <th>Completed On</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {history.map((item, index) => (
//                   <tr key={index}>
//                     <td>{item.projectTitle}</td>
//                     <td>{item.username || "-"}</td>
//                     <td>{item.email || "-"}</td>
//                     <td>{item.tasks?.length || 0}</td>
//                     <td>
//                       <span className="badge success">
//                         Completed
//                       </span>
//                     </td>
//                     <td>{item.completedOn}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default History;
import Sidebar from "../components/Sidebar";
import "../styles/history.css";

const History = () => {
  const history =
    JSON.parse(localStorage.getItem("projectHistory")) || [];

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="main-content">
        <header className="history-header">
          <h1>📁 Completed Project History</h1>
          <p>All successfully completed projects</p>
        </header>

        <div className="history-card">
          {history.length === 0 ? (
            <p className="empty-text">No completed projects yet</p>
          ) : (
            <table className="history-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Total Tasks</th>
                  <th>Status</th>
                  <th>Completed On</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item, index) => (
                  <tr key={index}>
                    <td>{item.projectTitle}</td>
                    <td>{item.totalTasks}</td>
                    <td>
                      <span className="badge success">
                        {item.status}
                      </span>
                    </td>
                    <td>{item.completedOn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
};

export default History;
