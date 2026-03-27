import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ users: 0, pets: 0, bookings: 0, todayBookings: 0 });
  const [recentBookings, setRecentBookings] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const [u, p, b] = await Promise.all([
        API.get("/users"),
        API.get("/pets"),
        API.get("/bookings"),
      ]);
      const today = new Date().toISOString().split("T")[0];
      const bookingData = Array.isArray(b.data) ? b.data : [];
      setStats({
        users: u.data.length,
        pets: p.data.length,
        bookings: bookingData.length,
        todayBookings: bookingData.filter(x => x.date === today).length,
      });
      setRecentBookings(bookingData.slice(0, 5));
      setRecentUsers(Array.isArray(u.data) ? u.data.slice(-5).reverse() : []);
    } catch (err) {
      console.error("Dashboard load error:", err);
    } finally { setLoading(false); }
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading dashboard...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "6px" }}>Welcome back, Admin 👋</h2>
      <p style={{ color: "#888", marginBottom: "28px", fontSize: "14px" }}>
        Here's what's happening with your PetCare platform today.
      </p>

      {/* Stat Cards */}
      <div style={statsGrid}>
        <StatCard label="Registered Users" value={stats.users} color="#4f46e5" icon="👥"
          hint="Total accounts on the platform" onClick={() => navigate("/users")} />
        <StatCard label="Pets Listed" value={stats.pets} color="#0891b2" icon="🐾"
          hint="Pets available for services" onClick={() => navigate("/pets")} />
        <StatCard label="Total Bookings" value={stats.bookings} color="#059669" icon="📅"
          hint="All bookings ever made" onClick={() => navigate("/bookings")} />
        <StatCard label="Today's Bookings" value={stats.todayBookings} color="#d97706" icon="⚡"
          hint="Bookings scheduled for today" onClick={() => navigate("/bookings")} />
      </div>

      <div style={twoCol}>
        {/* Recent Bookings */}
        <div style={section}>
          <div style={sectionHeader}>
            <h3 style={{ margin: 0 }}>Recent Bookings</h3>
            <button onClick={() => navigate("/bookings")} style={linkBtn}>View all →</button>
          </div>
          {recentBookings.length === 0
            ? <p style={emptyMsg}>No bookings yet</p>
            : recentBookings.map((b, i) => (
              <div key={i} style={listRow}>
                <div>
                  <p style={rowTitle}>{b.ownerName} — {b.petName}</p>
                  <p style={rowSub}>{b.service} · Rs.{b.amount}</p>
                </div>
                <span style={datePill}>{b.date}</span>
              </div>
            ))}
        </div>

        {/* Recent Users */}
        <div style={section}>
          <div style={sectionHeader}>
            <h3 style={{ margin: 0 }}>Recent Users</h3>
            <button onClick={() => navigate("/users")} style={linkBtn}>View all →</button>
          </div>
          {recentUsers.length === 0
            ? <p style={emptyMsg}>No users yet</p>
            : recentUsers.map((u, i) => (
              <div key={i} style={listRow}>
                <div style={avatar}>{u.name.charAt(0).toUpperCase()}</div>
                <div>
                  <p style={rowTitle}>{u.name}</p>
                  <p style={rowSub}>{u.email}</p>
                </div>
                <span style={{ ...rolePill, background: u.role === "admin" ? "#111" : "#e8f5e9", color: u.role === "admin" ? "#fff" : "#2e7d32" }}>
                  {u.role}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color, icon, hint, onClick }) {
  return (
    <div onClick={onClick} style={{ ...statCard, borderLeft: `4px solid ${color}`, cursor: "pointer" }}>
      <div style={{ fontSize: "32px" }}>{icon}</div>
      <div>
        <p style={{ fontSize: "30px", fontWeight: "700", margin: "2px 0", color }}>{value}</p>
        <p style={{ fontSize: "13px", fontWeight: "600", margin: "0 0 2px", color: "#333" }}>{label}</p>
        <p style={{ fontSize: "11px", color: "#aaa", margin: 0 }}>{hint}</p>
      </div>
    </div>
  );
}

const statsGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "16px", marginBottom: "28px" };
const statCard = { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: "16px", transition: "box-shadow 0.2s" };
const twoCol = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" };
const section = { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" };
const sectionHeader = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" };
const linkBtn = { background: "none", border: "none", color: "#4f46e5", cursor: "pointer", fontSize: "13px", fontWeight: "600" };
const listRow = { display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: "1px solid #f5f5f5" };
const rowTitle = { margin: 0, fontSize: "14px", fontWeight: "600" };
const rowSub = { margin: 0, fontSize: "12px", color: "#888" };
const datePill = { marginLeft: "auto", fontSize: "11px", background: "#f0f0f0", padding: "3px 8px", borderRadius: "10px", whiteSpace: "nowrap" };
const rolePill = { marginLeft: "auto", fontSize: "11px", padding: "3px 8px", borderRadius: "10px", fontWeight: "600" };
const avatar = { width: "34px", height: "34px", borderRadius: "50%", background: "#4f46e5", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flexShrink: 0 };
const emptyMsg = { color: "#aaa", fontSize: "14px", textAlign: "center", padding: "20px 0" };
