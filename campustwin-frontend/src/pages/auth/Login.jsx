import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../services/Api";
import { useAuth } from "../../context/AuthContext";

// Backend stores "faculty"; this frontend's routes/sidebars use "teacher".
// This is the one place that translation happens.
const roleToUi = { faculty: "teacher", student: "student", admin: "admin" };
const roleHome = { student: "/student/dashboard", teacher: "/teacher/dashboard", admin: "/admin/dashboard" };

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      const uiRole = roleToUi[data.user.role] || data.user.role;
      const userForContext = { ...data.user, role: uiRole };

      login(userForContext, data.token);
      navigate(roleHome[uiRole] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Could not reach the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo-circle">C</div>
        <h1>CampusTwin</h1>
        <p className="auth-subtitle">Welcome back!</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input type="email" placeholder="Email" value={form.email} onChange={update("email")} required />

          <label>Password</label>
          <input type="password" placeholder="Password" value={form.password} onChange={update("password")} required />

          {error && <p className="auth-error">{error}</p>}

          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="register-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
