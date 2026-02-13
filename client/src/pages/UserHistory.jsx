import Sidebar from "../components/UserSidebar";
import "../styles/history.css";

const UserHistory = () => {
  const userId = localStorage.getItem("userId");

  const history =
    JSON.parse(localStorage.getItem(`userHistory_${userId}`)) || [];

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="main-content">
        <header className="history-header">
          <h1>📁 My Completed Projects</h1>
          <p>Projects you have successfully completed</p>
        </header>

        <div className="history-card">
          {history.length === 0 ? (
            <p className="empty-text">
              You haven’t completed any projects yet
            </p>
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
                    <td>{item.tasks?.length || 0}</td>
                    <td>
                      <span className="badge success">
                        Completed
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

export default UserHistory;
