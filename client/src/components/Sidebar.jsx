// import { NavLink, useNavigate } from "react-router-dom";
// import "../styles/usersidebar.css";

// const Sidebar = () => {
//   const navigate = useNavigate();

//   const logout = () => {
//      localStorage.clear();
//     navigate("/login?role=admin");
//   };

//   return (
//     <aside className="sidebar">
//       <h2 className="logo">Admin 👑</h2>

//       <nav>
//         <NavLink to="/admin" end>
//           Dashboard
//         </NavLink>

//         <NavLink to="/admin/users">
//           Users
//         </NavLink>
 
//   <NavLink to="/admin/add-user">
//           Add Users
//         </NavLink>

//         <NavLink to="/admin/tasks">
//           Tasks
//         </NavLink>

        
//         <NavLink to="/admin/status">
//           Status
//         </NavLink>
        

//         <NavLink to="/admin/settings">
//           Settings
//         </NavLink>
//         <NavLink to="/admin/history">
//   History
// </NavLink>
//       </nav>


//       <button className="logout-btn" onClick={logout}>
//         Logout
//       </button>
//     </aside>
//   );
// };

// export default Sidebar;




import { NavLink, useNavigate } from "react-router-dom";
import "../styles/usersidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    // ✅ Remove ONLY auth-related data
    localStorage.removeItem("token");
    localStorage.removeItem("authUser");
    localStorage.removeItem("name");

    navigate("/login?role=admin");
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">Admin 👑</h2>

      <nav>
        <NavLink to="/admin" end>Dashboard</NavLink>
        <NavLink to="/admin/users">Users</NavLink>
        <NavLink to="/admin/add-user">Add Users</NavLink>
        <NavLink to="/admin/tasks">Tasks</NavLink>
        <NavLink to="/admin/status">Status</NavLink>
        <NavLink to="/admin/settings">Settings</NavLink>
        <NavLink to="/admin/history">History</NavLink>
      </nav>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
