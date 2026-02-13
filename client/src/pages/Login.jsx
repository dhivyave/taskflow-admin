
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "user";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password }
    );

    // 🔥 VERY IMPORTANT: clear old admin/user data
    // localStorage.clear();

    // ✅ Save NEW login data
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("authUser", JSON.stringify(res.data.user));
    localStorage.setItem("name", res.data.user.name);

    alert("Login successful ✅");
    console.log("ROLE FROM BACKEND:", res.data.user.role);

    // ✅ Role-based redirect
    if (res.data.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/user");
    }
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{role === "admin" ? "Admin Login" : "User Login"}</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {error && <p className="error">{error}</p>}
        </form>

        <p className="signup-text">
          New here?{" "}
          <Link to={`/signup?role=${role}`}>Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
