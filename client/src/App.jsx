import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelect from "./pages/RoleSelect";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/Admin";
import AdminUsers from "./pages/AdminUsers";
import AddUser from "./pages/AddUser";
import AdminTasks from "./pages/AdminTasks";
import History from "./pages/History";
import Settings from "./pages/Settings";
import User from "./pages/User";
import StatusPage from "./pages/StatusPage";
import UTask from "./pages/UTask";
import UserProfile from "./pages/UserProfile";
import AdminStatus from "./pages/AdminStatus";
import UserHistory from "./pages/UserHistory";
function App() {

  useEffect(() => {
    const prefs = JSON.parse(localStorage.getItem("preferences"));
    document.body.className = prefs?.darkMode ? "dark" : "light";
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelect />} />
        <Route path="/select-role" element={<RoleSelect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/add-user" element={<AddUser />} />
        <Route path="/admin/tasks" element={<AdminTasks />} />
        <Route path="/admin/history" element={<History />} />
        <Route path="/admin/settings" element={<Settings />} />
        <Route path="/user" element={<User />} />
        <Route path="/userstatus" element={<StatusPage />} />
        <Route path="/task" element={<UTask />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/admin/status" element={<AdminStatus />} />
        <Route path="/user/history" element={<UserHistory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
