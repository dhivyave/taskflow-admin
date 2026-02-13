import { useEffect, useState } from "react";
import axios from "axios";

const UserTasks = () => {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks/my", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setTasks(res.data));
  }, []);

  const updateStatus = async (id, status) => {
    await axios.patch(
      `http://localhost:5000/api/tasks/${id}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, status } : t))
    );
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Project</th>
          <th>Task</th>
          <th>Due</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((t) => (
          <tr key={t._id}>
            <td>{t.projectName}</td>
            <td>{t.taskType}</td>
            <td>{t.dueDate}</td>
            <td>
              <select
                value={t.status}
                onChange={(e) =>
                  updateStatus(t._id, e.target.value)
                }
              >
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTasks;
