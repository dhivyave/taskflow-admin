// import { useState, useEffect } from "react";
// import axios from "axios";
// import "../styles/settings.css";

// const Settings = () => {
//   const [admin, setAdmin] = useState({
//     name: "Admin",
//     email: "admin@example.com",
//   });

//   const [passwords, setPasswords] = useState({
//     current: "",
//     newPass: "",
//     confirm: "",
//   });

//   const [preferences, setPreferences] = useState({
//     darkMode: true,
//     notifications: true,
//   });

//   // Load preferences
//   useEffect(() => {
//     const savedPrefs = JSON.parse(localStorage.getItem("preferences"));
//     if (savedPrefs) setPreferences(savedPrefs);
//   }, []);

// useEffect(() => {
//   document.body.className = preferences.darkMode ? "dark" : "light";
// }, [preferences.darkMode]);
//   // Save profile
//   const handleSaveProfile = () => {
//     alert("Profile updated successfully ✅");
//   };

//   // Update password
//   const handleUpdatePassword = async () => {
//     if (passwords.newPass !== passwords.confirm) {
//       alert("Passwords do not match ❌");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");

//       await axios.put(
//         "http://localhost:5000/api/users/change-password",
//         {
//           currentPassword: passwords.current,
//           newPassword: passwords.newPass,
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       alert("Password updated successfully 🔐");
//       setPasswords({ current: "", newPass: "", confirm: "" });
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to update password");
//     }
//   };

//   // Save preferences
//   const handlePreferences = (key) => {
//     const updated = { ...preferences, [key]: !preferences[key] };
//     setPreferences(updated);
//     localStorage.setItem("preferences", JSON.stringify(updated));
//   };

//   // Logout
//   const handleLogout = () => {
//     if (window.confirm("Are you sure you want to logout?")) {
//       localStorage.clear();
//       window.location.href = "/login";
//     }
//   };

//   return (
//     <div className="settings-container">
//        <div className="settings-grid">
//       <h2>⚙️ Settings</h2>

//       {/* Profile */}
//       <div className="settings-card">
//         <h3>👤 Profile</h3>
//         <input
//           value={admin.name}
//           onChange={(e) => setAdmin({ ...admin, name: e.target.value })}
//           placeholder="Admin Name"
//         />
//         <input
//           value={admin.email}
//           onChange={(e) => setAdmin({ ...admin, email: e.target.value })}
//           placeholder="Admin Email"
//         />
//         <button className="save-btn" onClick={handleSaveProfile}>
//           Save Profile
//         </button>
//       </div>

//       {/* Account Info */}
//       <div className="settings-card">
//         <h3>ℹ️ Account Info</h3>
//         <p><strong>Role:</strong> Admin</p>
//         <p><strong>Status:</strong> Active</p>
//       </div>

//       {/* Change Password */}
//       <div className="settings-card">
//         <h3>🔐 Change Password</h3>
//         <input
//           type="password"
//           placeholder="Current Password"
//           value={passwords.current}
//           onChange={(e) =>
//             setPasswords({ ...passwords, current: e.target.value })
//           }
//         />
//         <input
//           type="password"
//           placeholder="New Password"
//           value={passwords.newPass}
//           onChange={(e) =>
//             setPasswords({ ...passwords, newPass: e.target.value })
//           }
//         />
//         <input
//           type="password"
//           placeholder="Confirm Password"
//           value={passwords.confirm}
//           onChange={(e) =>
//             setPasswords({ ...passwords, confirm: e.target.value })
//           }
//         />
//         <button className="save-btn" onClick={handleUpdatePassword}>
//           Update Password
//         </button>
//       </div>

//      {/* Preferences */}
// <div className="settings-card">
//   <h3>🎨 Preferences</h3>

//   <div className="pref-row">
//     <span>Dark Mode</span>
//     <label className="switch">
//       <input
//         type="checkbox"
//         checked={preferences.darkMode}
//         onChange={() => handlePreferences("darkMode")}
//       />
//       <span className="slider"></span>
//     </label>
//   </div>

//   <div className="pref-row">
//     <span>Email Notifications</span>
//     <label className="switch">
//       <input
//         type="checkbox"
//         checked={preferences.notifications}
//         onChange={() => handlePreferences("notifications")}
//       />
//       <span className="slider"></span>
//     </label>
//   </div>
  
// </div>


//       {/* Session */}
//       <div className="settings-card danger">
//         <h3>🚪 Session</h3>
//         <button className="danger-btn" onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//       </div>
//     </div>
//   );
// };

// export default Settings;




import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/settings.css";

const Settings = () => {
  const role = localStorage.getItem("role") || "user";

  const [profile, setProfile] = useState({
    name: localStorage.getItem("name") || "",
    email: localStorage.getItem("email") || "",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const [preferences, setPreferences] = useState({
    darkMode: true,
    notifications: true,
  });

  /* 🔹 Load preferences */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("preferences"));
    if (saved) setPreferences(saved);
  }, []);

  /* 🔹 Apply theme */
  useEffect(() => {
    document.body.className = preferences.darkMode ? "dark" : "light";
  }, [preferences.darkMode]);

  /* 🔹 Save profile */
  const handleSaveProfile = () => {
    localStorage.setItem("name", profile.name);
    localStorage.setItem("email", profile.email);
    alert("Profile updated successfully ✅");
  };

  /* 🔹 Update password */
  const handleUpdatePassword = async () => {
    if (passwords.newPass !== passwords.confirm) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/users/change-password",
        {
          currentPassword: passwords.current,
          newPassword: passwords.newPass,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Password updated successfully 🔐");
      setPasswords({ current: "", newPass: "", confirm: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update password");
    }
  };

  /* 🔹 Toggle preferences */
  const togglePref = (key) => {
    const updated = { ...preferences, [key]: !preferences[key] };
    setPreferences(updated);
    localStorage.setItem("preferences", JSON.stringify(updated));
  };

  /* 🔹 Logout */
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      window.location.href = "/login";
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-grid">
        <h2>⚙️ Settings</h2>

        {/* 👤 PROFILE */}
        <div className="settings-card">
          <h3>👤 Profile</h3>
          <input
            value={profile.name}
            onChange={(e) =>
              setProfile({ ...profile, name: e.target.value })
            }
            placeholder="Name"
          />
          <input
            value={profile.email}
            onChange={(e) =>
              setProfile({ ...profile, email: e.target.value })
            }
            placeholder="Email"
          />
          <button className="save-btn" onClick={handleSaveProfile}>
            Save Profile
          </button>
        </div>

        {/* ℹ️ ACCOUNT INFO */}
        <div className="settings-card">
          <h3>ℹ️ Account Info</h3>
          <p><strong>Role:</strong> {role}</p>
          <p><strong>Status:</strong> Active</p>
        </div>

        {/* 🔐 CHANGE PASSWORD */}
        <div className="settings-card">
          <h3>🔐 Change Password</h3>
          <input
            type="password"
            placeholder="Current Password"
            value={passwords.current}
            onChange={(e) =>
              setPasswords({ ...passwords, current: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="New Password"
            value={passwords.newPass}
            onChange={(e) =>
              setPasswords({ ...passwords, newPass: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={passwords.confirm}
            onChange={(e) =>
              setPasswords({ ...passwords, confirm: e.target.value })
            }
          />
          <button className="save-btn" onClick={handleUpdatePassword}>
            Update Password
          </button>
        </div>

        {/* 🎨 PREFERENCES */}
        <div className="settings-card">
          <h3>🎨 Preferences</h3>

          <div className="pref-row">
            <span>Dark Mode</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.darkMode}
                onChange={() => togglePref("darkMode")}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="pref-row">
            <span>Email Notifications</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.notifications}
                onChange={() => togglePref("notifications")}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* 🛠 ADMIN ONLY */}
        {role === "admin" && (
          <div className="settings-card admin">
            <h3>🛠 Admin Controls</h3>
            <button>Reset All User Tasks</button>
            <button className="danger-btn">Clear System Data</button>
          </div>
        )}

        {/* 🚪 SESSION */}
        <div className="settings-card danger">
          <h3>🚪 Session</h3>
          <button className="danger-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
