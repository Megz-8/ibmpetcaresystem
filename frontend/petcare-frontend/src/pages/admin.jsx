import { useEffect, useState } from "react";
import { formatDate } from "../utils/formatDate";
import API from "../api/api";

export default function Admin() {
  const [pets, setPets] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newPet, setNewPet] = useState({ name: "", type: "", breed: "", age: "" });
  const [petMsg, setPetMsg] = useState("");

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [petRes, bookingRes, userRes] = await Promise.all([
        API.get("/pets"),
        API.get("/bookings"),
        API.get("/users"),
      ]);
      setPets(petRes.data || []);
      setBookings(bookingRes.data || []);
      setUsers(userRes.data || []);
    } catch (err) {
      setError("Failed to fetch data. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  // ---- USER ACTIONS ----
  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    try {
      await API.delete(`/users/${id}`);
      setUsers(users.filter(u => u._id !== id));
    } catch { alert("Failed to delete user"); }
  };

  const toggleRole = async (user) => {
    const newRole = user.role === "admin" ? "user" : "admin";
    try {
      await API.put(`/users/${user._id}`, { role: newRole });
      setUsers(users.map(u => u._id === user._id ? { ...u, role: newRole } : u));
    } catch { alert("Failed to update role"); }
  };

  // ---- PET ACTIONS ----
  const addPet = async (e) => {
    e.preventDefault();
    setPetMsg("");
    try {
      const res = await API.post("/pets", newPet);
      setPets([...pets, res.data.pet || res.data]);
      setNewPet({ name: "", type: "", breed: "", age: "" });
      setPetMsg("✅ Pet added");
    } catch { setPetMsg("❌ Failed to add pet"); }
  };

  const deletePet = async (id) => {
    if (!confirm("Delete this pet?")) return;
    try {
      await API.delete(`/pets/${id}`);
      setPets(pets.filter(p => p._id !== id));
    } catch { alert("Failed to delete pet"); }
  };

  // ---- BOOKING ACTIONS ----
  const deleteBooking = async (id) => {
    if (!confirm("Delete this booking?")) return;
    try {
      await API.delete(`/bookings/${id}`);
      setBookings(bookings.filter(b => b._id !== id));
    } catch { alert("Failed to delete booking"); }
  };

  if (loading) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading dashboard...</h2>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  const today = new Date().toISOString().split("T")[0];
  const todayBookings = bookings.filter(b => b.date === today).length;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Admin Dashboard 📊</h1>

      {/* Tabs */}
      <div style={tabBar}>
        {["dashboard", "users", "pets", "bookings"].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ ...tabBtn, ...(activeTab === tab ? tabActive : {}) }}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* ===== DASHBOARD ===== */}
      {activeTab === "dashboard" && (
        <>
          <div style={statsContainer}>
            <div style={cardStyle}><h3>Total Pets</h3><p style={numberStyle}>{pets.length}</p></div>
            <div style={cardStyle}><h3>Total Bookings</h3><p style={numberStyle}>{bookings.length}</p></div>
            <div style={cardStyle}><h3>Today's Bookings</h3><p style={numberStyle}>{todayBookings}</p></div>
            <div style={cardStyle}><h3>Total Users</h3><p style={numberStyle}>{users.length}</p></div>
          </div>
          <div style={{ marginTop: "40px" }}>
            <h2>Recent Bookings</h2>
            <table style={tableStyle}>
              <thead><tr style={theadStyle}>
                <th style={thStyle}>Owner</th><th style={thStyle}>Pet</th>
                <th style={thStyle}>Service</th><th style={thStyle}>Date</th>
              </tr></thead>
              <tbody>
                {bookings.length === 0
                  ? <tr><td colSpan="4" style={tdStyle}>No bookings</td></tr>
                  : bookings.slice(0, 5).map((b, i) => (
                    <tr key={i}>
                      <td style={tdStyle}>{b.ownerName}</td>
                      <td style={tdStyle}>{b.petName}</td>
                      <td style={tdStyle}>{b.service}</td>
                      <td style={tdStyle}>{formatDate(b.date)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ===== USERS ===== */}
      {activeTab === "users" && (
        <div style={{ marginTop: "20px" }}>
          <h2>Registered Users ({users.length})</h2>
          <table style={tableStyle}>
            <thead><tr style={theadStyle}>
              <th style={thStyle}>Name</th><th style={thStyle}>Email</th>
              <th style={thStyle}>Phone</th><th style={thStyle}>Role</th>
              <th style={thStyle}>Joined</th><th style={thStyle}>Actions</th>
            </tr></thead>
            <tbody>
              {users.length === 0
                ? <tr><td colSpan="6" style={tdStyle}>No users found</td></tr>
                : users.map(u => (
                  <tr key={u._id}>
                    <td style={tdStyle}>{u.name}</td>
                    <td style={tdStyle}>{u.email}</td>
                    <td style={tdStyle}>{u.phone || "-"}</td>
                    <td style={tdStyle}>
                      <span style={{ ...roleBadge, background: u.role === "admin" ? "#111" : "#e0e0e0", color: u.role === "admin" ? "#fff" : "#333" }}>
                        {u.role}
                      </span>
                    </td>
                    <td style={tdStyle}>{formatDate(u.createdAt)}</td>
                    <td style={tdStyle}>
                      <button onClick={() => toggleRole(u)} style={actionBtn}>
                        {u.role === "admin" ? "Make User" : "Make Admin"}
                      </button>
                      <button onClick={() => deleteUser(u._id)} style={{ ...actionBtn, background: "#ff4444", color: "#fff", marginLeft: "6px" }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== PETS ===== */}
      {activeTab === "pets" && (
        <div style={{ marginTop: "20px" }}>
          <h2>Manage Pets ({pets.length})</h2>

          {/* Add Pet Form */}
          <form onSubmit={addPet} style={{ display: "flex", gap: "10px", flexWrap: "wrap", margin: "20px 0", padding: "20px", background: "#f9f9f9", borderRadius: "10px" }}>
            <input placeholder="Name" value={newPet.name} onChange={e => setNewPet({ ...newPet, name: e.target.value })} style={inputStyle} required />
            <input placeholder="Type (dog/cat/bird)" value={newPet.type} onChange={e => setNewPet({ ...newPet, type: e.target.value })} style={inputStyle} required />
            <input placeholder="Breed" value={newPet.breed} onChange={e => setNewPet({ ...newPet, breed: e.target.value })} style={inputStyle} />
            <input placeholder="Age" type="number" value={newPet.age} onChange={e => setNewPet({ ...newPet, age: e.target.value })} style={inputStyle} />
            <button type="submit" style={{ ...actionBtn, background: "#111", color: "#fff" }}>+ Add Pet</button>
          </form>
          {petMsg && <p style={{ color: petMsg.includes("❌") ? "red" : "green" }}>{petMsg}</p>}

          <table style={tableStyle}>
            <thead><tr style={theadStyle}>
              <th style={thStyle}>Name</th><th style={thStyle}>Type</th>
              <th style={thStyle}>Breed</th><th style={thStyle}>Age</th>
              <th style={thStyle}>Actions</th>
            </tr></thead>
            <tbody>
              {pets.length === 0
                ? <tr><td colSpan="5" style={tdStyle}>No pets found</td></tr>
                : pets.map(p => (
                  <tr key={p._id}>
                    <td style={tdStyle}>{p.name}</td>
                    <td style={tdStyle}>{p.type}</td>
                    <td style={tdStyle}>{p.breed || "-"}</td>
                    <td style={tdStyle}>{p.age || "-"}</td>
                    <td style={tdStyle}>
                      <button onClick={() => deletePet(p._id)} style={{ ...actionBtn, background: "#ff4444", color: "#fff" }}>Delete</button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== BOOKINGS ===== */}
      {activeTab === "bookings" && (
        <div style={{ marginTop: "20px" }}>
          <h2>All Bookings ({bookings.length})</h2>
          <table style={tableStyle}>
            <thead><tr style={theadStyle}>
              <th style={thStyle}>Owner</th><th style={thStyle}>Contact</th>
              <th style={thStyle}>Pet</th><th style={thStyle}>Service</th>
              <th style={thStyle}>Amount</th><th style={thStyle}>Date</th>
              <th style={thStyle}>Actions</th>
            </tr></thead>
            <tbody>
              {bookings.length === 0
                ? <tr><td colSpan="7" style={tdStyle}>No bookings</td></tr>
                : bookings.map(b => (
                  <tr key={b._id}>
                    <td style={tdStyle}>{b.ownerName}</td>
                    <td style={tdStyle}>{b.contact}</td>
                    <td style={tdStyle}>{b.petName}</td>
                    <td style={tdStyle}>{b.service}</td>
                    <td style={tdStyle}>Rs.{b.amount}</td>
                    <td style={tdStyle}>{formatDate(b.date)}</td>
                    <td style={tdStyle}>
                      <button onClick={() => deleteBooking(b._id)} style={{ ...actionBtn, background: "#ff4444", color: "#fff" }}>Delete</button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const statsContainer = { display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "20px" };
const cardStyle = { flex: "1", minWidth: "180px", padding: "20px", borderRadius: "10px", background: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", textAlign: "center" };
const numberStyle = { fontSize: "30px", fontWeight: "bold", marginTop: "10px" };
const tableStyle = { width: "100%", marginTop: "10px", borderCollapse: "collapse" };
const theadStyle = { background: "#111", color: "#fff" };
const thStyle = { padding: "10px", textAlign: "left" };
const tdStyle = { padding: "10px", borderBottom: "1px solid #ddd" };
const tabBar = { display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" };
const tabBtn = { padding: "8px 20px", borderRadius: "6px", border: "1px solid #ddd", cursor: "pointer", background: "#f5f5f5" };
const tabActive = { background: "#111", color: "#fff", border: "1px solid #111" };
const roleBadge = { padding: "3px 10px", borderRadius: "12px", fontSize: "13px", fontWeight: "bold" };
const actionBtn = { padding: "5px 10px", borderRadius: "4px", border: "1px solid #ddd", cursor: "pointer", background: "#f0f0f0" };
const inputStyle = { padding: "8px 12px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "14px" };
