import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={navStyle}>
      <h2>PetCare 🐾</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/pets" style={linkStyle}>Pets</Link>
        <Link to="/bookings" style={linkStyle}>Bookings</Link>
        <Link to="/rating" style={linkStyle}>Rating</Link>
        {user?.role === "admin" && (
          <a href="http://localhost:5174" target="_blank" rel="noreferrer" style={{ ...linkStyle, color: "#ffc107" }}>Admin Panel ↗</a>
        )}

        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "#ccc", fontSize: "14px" }}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={logoutBtn}>Logout</button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: "10px" }}>
            <Link to="/login" style={authBtn}>Login</Link>
            <Link to="/register" style={{ ...authBtn, background: "#fff", color: "#111" }}>Register</Link>
          </div>
        )}
      </div>
    </div>
  );
}

const navStyle = { position: "sticky", top: 0, zIndex: 1000, background: "#111", color: "#fff", padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" };
const linkStyle = { color: "white", textDecoration: "none" };
const logoutBtn = { padding: "6px 14px", background: "transparent", color: "#fff", border: "1px solid #fff", borderRadius: "6px", cursor: "pointer" };
const authBtn = { padding: "6px 14px", background: "transparent", color: "#fff", border: "1px solid #fff", borderRadius: "6px", textDecoration: "none", fontSize: "14px" };
