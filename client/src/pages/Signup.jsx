


import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import "../styles/signup.css";

const Signup = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role");

  const navigate = useNavigate();

  // 🚨 redirect if role missing
  useEffect(() => {
    if (!role) {
      navigate("/select-role");
    }
  }, [role, navigate]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    await api.post("/auth/register", {
      name: form.name,
      email: form.email,
      password: form.password
    });

    alert("Signup successful! Please login.");
    navigate(`/login?role=${role}`);
  } catch (error) {
    setError(error.response?.data?.message || "Signup failed");
  }
};

  if (!role) return null; // avoid render before redirect

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>{role === "admin" ? "Admin Sign Up" : "User Sign Up"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Create Account</button>

          {error && <p className="error">{error}</p>}
        </form>

        <p>
          Already registered?{" "}
          <Link to={`/login?role=${role}`}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
