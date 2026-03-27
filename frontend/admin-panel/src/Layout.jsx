import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const navItems = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/users", label: "Users", icon: "👥" },
  { to: "/pets", label: "Pets", icon: "🐾" },
  { to: "/bookings", label: "Bookings", icon: "📅" },
];

export default function Layout({ children }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div style={wrapper}>
      {/* Sidebar */}
      <aside style={sidebar}>
        <div style={brand}>
          <span style={{ fontSize: "22px" }}>🐾</span>
          <span style={{ fontWeight: "700", fontSize: "16px" }}>PetCare Admin</span>
        </div>

        <nav style={{ flex: 1 }}>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              style={({ isActive }) => ({ ...navLink, ...(isActive ? navActive : {}) })}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div style={userInfo}>
          <div style={{ fontSize: "13px", color: "#ccc" }}>Logged in as</div>
          <div style={{ fontSize: "14px", fontWeight: "600", marginBottom: "10px" }}>{admin?.name}</div>
          <button onClick={handleLogout} style={logoutBtn}>Logout</button>
        </div>
      </aside>

      {/* Main content */}
      <main style={main}>
        {children}
      </main>
    </div>
  );
}

const wrapper = { display: "flex", minHeight: "100vh", background: "#f0f2f5" };
const sidebar = { width: "220px", background: "#111", color: "#fff", display: "flex", flexDirection: "column", padding: "0", flexShrink: 0 };
const brand = { display: "flex", alignItems: "center", gap: "10px", padding: "20px 16px", borderBottom: "1px solid #333" };
const navLink = { display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", color: "#ccc", textDecoration: "none", fontSize: "14px", transition: "background 0.2s" };
const navActive = { background: "#333", color: "#fff", borderLeft: "3px solid #fff" };
const userInfo = { padding: "16px", borderTop: "1px solid #333" };
const logoutBtn = { width: "100%", padding: "8px", background: "transparent", color: "#ccc", border: "1px solid #555", borderRadius: "6px", cursor: "pointer", fontSize: "13px" };
const main = { flex: 1, padding: "30px", overflowY: "auto" };
