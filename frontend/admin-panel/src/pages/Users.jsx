import { useEffect, useState } from "react";
import API from "../api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch { alert("Failed to load users"); }
    finally { setLoading(false); }
  };

  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    await API.delete(`/users/${id}`);
    setUsers(users.filter(u => u._id !== id));
  };

  const toggleRole = async (user) => {
    const newRole = user.role === "admin" ? "user" : "admin";
    await API.put(`/users/${user._id}`, { role: newRole });
    setUsers(users.map(u => u._id === user._id ? { ...u, role: newRole } : u));
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div style={pageHeader}>
        <h2 style={{ margin: 0 }}>Users ({users.length})</h2>
        <input placeholder="Search by name or email..." value={search}
          onChange={e => setSearch(e.target.value)} style={searchInput} />
      </div>

      <table style={tableStyle}>
        <thead>
          <tr style={theadStyle}>
            <th style={th}>Name</th>
            <th style={th}>Email</th>
            <th style={th}>Phone</th>
            <th style={th}>Role</th>
            <th style={th}>Joined</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0
            ? <tr><td colSpan="6" style={td}>No users found</td></tr>
            : filtered.map(u => (
              <tr key={u._id} style={{ background: "#fff" }}>
                <td style={td}>{u.name}</td>
                <td style={td}>{u.email}</td>
                <td style={td}>{u.phone || "-"}</td>
                <td style={td}>
                  <span style={{ ...badge, background: u.role === "admin" ? "#111" : "#e8f5e9", color: u.role === "admin" ? "#fff" : "#2e7d32" }}>
                    {u.role}
                  </span>
                </td>
                <td style={td}>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td style={td}>
                  {u.email === "admin@petcare.com" ? (
                    <span style={{ fontSize: "12px", color: "#aaa", fontStyle: "italic" }}>🔒 Protected</span>
                  ) : (
                    <>
                      <button onClick={() => toggleRole(u)} style={btnSecondary}>
                        {u.role === "admin" ? "Revoke Admin" : "Make Admin"}
                      </button>
                      <button onClick={() => deleteUser(u._id)} style={{ ...btnDanger, marginLeft: "6px" }}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

const pageHeader = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" };
const searchInput = { padding: "8px 14px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "14px", width: "260px" };
const tableStyle = { width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" };
const theadStyle = { background: "#111", color: "#fff" };
const th = { padding: "12px 14px", textAlign: "left", fontWeight: "600", fontSize: "13px" };
const td = { padding: "12px 14px", borderBottom: "1px solid #f0f0f0", fontSize: "14px" };
const badge = { padding: "3px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "600" };
const btnSecondary = { padding: "5px 10px", borderRadius: "5px", border: "1px solid #ddd", cursor: "pointer", fontSize: "12px", background: "#f5f5f5" };
const btnDanger = { padding: "5px 10px", borderRadius: "5px", border: "none", cursor: "pointer", fontSize: "12px", background: "#ff4444", color: "#fff" };
