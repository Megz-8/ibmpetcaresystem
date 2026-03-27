import { useEffect, useState } from "react";
import API from "../api";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => { load(); }, []);

  const load = async () => {
    setError("");
    try {
      const res = await API.get("/bookings");
      // handle both array and axios response shapes
      const data = Array.isArray(res.data) ? res.data : [];
      setBookings(data);
    } catch (err) {
      console.error("Bookings load error:", err);
      setError("Failed to load bookings. Make sure the appointment service is running.");
    } finally {
      setLoading(false);
    }
  };

  const deleteBooking = async (id) => {
    if (!confirm("Delete this booking?")) return;
    try {
      await API.delete(`/bookings/${id}`);
      setBookings(prev => prev.filter(b => b._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete booking");
    }
  };

  const today = new Date().toISOString().split("T")[0];

  const filtered = bookings.filter(b => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      (b.ownerName || "").toLowerCase().includes(q) ||
      (b.petName || "").toLowerCase().includes(q) ||
      (b.service || "").toLowerCase().includes(q);

    if (filter === "today")    return matchSearch && b.date === today;
    if (filter === "upcoming") return matchSearch && b.date > today;
    if (filter === "past")     return matchSearch && b.date < today;
    return matchSearch;
  });

  if (loading) return <p style={{ padding: "20px" }}>Loading bookings...</p>;

  return (
    <div>
      {/* Header */}
      <div style={pageHeader}>
        <h2 style={{ margin: 0 }}>Bookings ({bookings.length})</h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            placeholder="Search owner, pet or service..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={searchInput}
          />
          <select value={filter} onChange={e => setFilter(e.target.value)} style={searchInput}>
            <option value="all">All</option>
            <option value="today">Today</option>
            <option value="upcoming">Upcoming</option>
            <option value="past">Past</option>
          </select>
          <button onClick={load} style={refreshBtn}>↻ Refresh</button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={errorBox}>
          ⚠️ {error}
          <button onClick={load} style={{ marginLeft: "12px", cursor: "pointer" }}>Retry</button>
        </div>
      )}

      {/* Stats row */}
      {!error && (
        <div style={statsRow}>
          <span style={statPill}>Total: {bookings.length}</span>
          <span style={{ ...statPill, background: "#fff3cd" }}>Today: {bookings.filter(b => b.date === today).length}</span>
          <span style={{ ...statPill, background: "#e8f5e9" }}>Upcoming: {bookings.filter(b => b.date > today).length}</span>
          <span style={{ ...statPill, background: "#f5f5f5" }}>Past: {bookings.filter(b => b.date < today).length}</span>
        </div>
      )}

      {/* Table */}
      {filtered.length === 0 ? (
        <div style={emptyBox}>
          {search || filter !== "all"
            ? "No bookings match your filter."
            : "No bookings yet. Bookings made from the main site will appear here."}
        </div>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr style={theadStyle}>
              <th style={th}>#</th>
              <th style={th}>Owner</th>
              <th style={th}>Contact</th>
              <th style={th}>Pet</th>
              <th style={th}>Age</th>
              <th style={th}>Service</th>
              <th style={th}>Amount</th>
              <th style={th}>Date</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b, i) => {
              const isPast = b.date < today;
              const isToday = b.date === today;
              return (
                <tr key={b._id} style={{ background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                  <td style={td}>{i + 1}</td>
                  <td style={td}>{b.ownerName || "-"}</td>
                  <td style={td}>{b.contact || "-"}</td>
                  <td style={td}>{b.petName || "-"}</td>
                  <td style={td}>{b.age || "-"}</td>
                  <td style={td}>{b.service || "-"}</td>
                  <td style={td}>{b.amount ? `Rs.${b.amount}` : "-"}</td>
                  <td style={td}>
                    <span style={{
                      ...dateBadge,
                      background: isToday ? "#fff3cd" : isPast ? "#f5f5f5" : "#e8f5e9",
                      color: isToday ? "#856404" : isPast ? "#888" : "#2e7d32"
                    }}>
                      {b.date || "-"}
                    </span>
                  </td>
                  <td style={td}>
                    <button onClick={() => deleteBooking(b._id)} style={btnDanger}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

const pageHeader = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "10px" };
const searchInput = { padding: "8px 14px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "14px" };
const refreshBtn = { padding: "8px 14px", borderRadius: "6px", border: "1px solid #ddd", cursor: "pointer", background: "#f5f5f5", fontSize: "14px" };
const statsRow = { display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" };
const statPill = { padding: "5px 14px", borderRadius: "20px", fontSize: "13px", fontWeight: "600", background: "#e3e8ff" };
const tableStyle = { width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" };
const theadStyle = { background: "#111", color: "#fff" };
const th = { padding: "11px 14px", textAlign: "left", fontWeight: "600", fontSize: "13px" };
const td = { padding: "11px 14px", borderBottom: "1px solid #f0f0f0", fontSize: "14px" };
const dateBadge = { padding: "3px 10px", borderRadius: "10px", fontSize: "12px", fontWeight: "600" };
const btnDanger = { padding: "5px 10px", borderRadius: "5px", border: "none", cursor: "pointer", fontSize: "12px", background: "#ff4444", color: "#fff" };
const errorBox = { background: "#fff3cd", border: "1px solid #ffc107", borderRadius: "8px", padding: "14px 18px", marginBottom: "16px", fontSize: "14px" };
const emptyBox = { textAlign: "center", padding: "60px 20px", color: "#888", background: "#fff", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", fontSize: "15px" };
