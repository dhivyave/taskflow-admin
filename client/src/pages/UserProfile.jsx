import { useEffect, useState } from "react";
import UserSidebar from "../components/UserSidebar";
import "../styles/ProfilePage.css";

export default function UserProfile() {
  const storedName = localStorage.getItem("name") || "User";

  const [name, setName] = useState(storedName);
  const [editMode, setEditMode] = useState(false);
  const [photo, setPhoto] = useState(
    localStorage.getItem("profilePhoto")
  );

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const allTasks =
      JSON.parse(localStorage.getItem("adminTasks")) || [];

    const userTasks = allTasks.filter(
      (t) =>
        t.username &&
        t.username.toLowerCase() ===
          storedName.toLowerCase()
    );

    setTasks(userTasks);
  }, [storedName]);

  /* 📊 Stats */
  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;

  const overdue = tasks.filter(
    (t) =>
      t.status !== "Completed" &&
      (t.progressLogs?.length || 0) >
        parseInt(t.deadline || 0)
  ).length;

  /* 🔥 Streak */
  const logs = tasks.flatMap((t) => t.progressLogs || []);
  const streak = [...new Set(logs.map((l) => l.date))].length;

  /* 🖼 Upload photo */
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem("profilePhoto", reader.result);
      setPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  /* ✏️ Save profile */
  const saveProfile = () => {
    localStorage.setItem("name", name);
    setEditMode(false);
  };

  return (
    <div className="profile-layout">
      <UserSidebar />

      <main className="profile-content">
        <h2>👤 My Profile</h2>

        {/* PROFILE CARD */}
        <div className="profile-card">
          <div className="avatar">
            {photo ? (
              <img src={photo} alt="profile" />
            ) : (
              name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="profile-info">
            {editMode ? (
              <>
                <input
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />
                <button onClick={saveProfile}>
                  Save
                </button>
              </>
            ) : (
              <>
                <h3>{name}</h3>
                <p>Role: User</p>
                <p>🔥 Streak: {streak} days</p>
              </>
            )}
          </div>

          <div className="profile-actions">
            <button
              onClick={() =>
                setEditMode(!editMode)
              }
            >
              ✏️ Edit
            </button>

            <label className="upload-btn">
              🖼 Upload
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handlePhotoUpload}
              />
            </label>
          </div>
        </div>

        {/* STATS */}
        <div className="profile-stats">
          <div className="p-card completed">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>

          <div className="p-card progress">
            <h3>{inProgress}</h3>
            <p>In Progress</p>
          </div>

          <div className="p-card overdue">
            <h3>{overdue}</h3>
            <p>Overdue</p>
          </div>
        </div>
      </main>
    </div>
  );
}
