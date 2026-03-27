import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", address: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/auth/register", form);
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div style={wrapper}>
      <div style={card}>
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Create Account 🐾</h2>

        {error && <p style={errorStyle}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input style={inputStyle} type="text" placeholder="Full Name" value={form.name} onChange={set("name")} required />
          <input style={inputStyle} type="email" placeholder="Email" value={form.email} onChange={set("email")} required />
          <input style={inputStyle} type="password" placeholder="Password" value={form.password} onChange={set("password")} required />
          <input style={inputStyle} type="text" placeholder="Phone (optional)" value={form.phone} onChange={set("phone")} />
          <input style={inputStyle} type="text" placeholder="Address (optional)" value={form.address} onChange={set("address")} />
          <button style={btnStyle} type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "15px" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#111", fontWeight: "bold" }}>Login</Link>
        </p>
      </div>
    </div>
  );
}

const wrapper = { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "70vh" };
const card = { background: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", width: "100%", maxWidth: "400px" };
const inputStyle = { display: "block", width: "100%", padding: "10px 14px", marginBottom: "14px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "15px", boxSizing: "border-box" };
const btnStyle = { width: "100%", padding: "12px", background: "#111", color: "#fff", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer" };
const errorStyle = { color: "red", marginBottom: "12px", textAlign: "center" };
