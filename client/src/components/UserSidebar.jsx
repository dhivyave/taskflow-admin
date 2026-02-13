import "../styles/usersidebar.css";
import { NavLink, useNavigate } from "react-router-dom";

const UserSidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">User 👤</h2>

      <nav>
        <NavLink to="/user" end>
          Dashboard
        </NavLink>

        <NavLink to="/task">
          My Tasks
        </NavLink>

        <NavLink to="/userstatus">
          View Status
        </NavLink>

        <NavLink to="/profile">
          Profile
        </NavLink>


        <NavLink to="/user/history">
          History
        </NavLink>
        
         <NavLink to="/admin/settings">
          Settings
        </NavLink>

      </nav>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </aside>
  );
};

export default UserSidebar;
