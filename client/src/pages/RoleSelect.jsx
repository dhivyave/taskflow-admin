import { useNavigate } from "react-router-dom";
 import "../styles/roleSelect.css";

const SelectRole = () => {
  const navigate = useNavigate();

  return (
    <div className="role-container">
      <h2>Select your role</h2>

      <button onClick={() => navigate("/login?role=admin")}>
        Admin
      </button>

      <button onClick={() => navigate("/login?role=user")}>
        User
      </button>
    </div>
  );
};

export default SelectRole;
