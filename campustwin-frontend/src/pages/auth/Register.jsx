import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../services/Api";
import { useAuth } from "../../context/AuthContext";

// Backend stores "faculty"; this frontend's routes/sidebars use "teacher".
const uiToRole = { teacher: "faculty", student: "student", admin: "admin" };
const roleToUi = { faculty: "teacher", student: "student", admin: "admin" };
const roleHome = { student: "/student/dashboard", teacher: "/teacher/dashboard", admin: "/admin/dashboard" };

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNo: "",
    department: "CSE",
    role: "student",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Fill in your name, email, and password.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        department: form.department,
        role: uiToRole[form.role] || form.role,
      });

      const uiRole = roleToUi[data.user.role] || data.user.role;
      const userForContext = { ...data.user, role: uiRole, rollNo: form.rollNo };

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
        <h1>Create Account</h1>
        <p className="auth-subtitle">Join CampusTwin</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input type="text" placeholder="Enter Full Name" value={form.name} onChange={update("name")} required />

          <label>Email</label>
          <input type="email" placeholder="Enter Email" value={form.email} onChange={update("email")} required />

          <label>Roll Number</label>
          <input type="text" placeholder="Enter Roll Number" value={form.rollNo} onChange={update("rollNo")} />

          <label>Department</label>
          <select value={form.department} onChange={update("department")}>
            <option>CSE</option>
            <option>BCA</option>
            <option>BPHARM</option>
            <option>NURSING</option>
          </select>

          <label>I am a</label>
          <select value={form.role} onChange={update("role")}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>

          <label>Password</label>
          <input type="password" placeholder="Enter Password" value={form.password} onChange={update("password")} required />

          {error && <p className="auth-error">{error}</p>}

          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="register-text">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
