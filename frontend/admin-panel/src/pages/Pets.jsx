import { useEffect, useState } from "react";
import API from "../api";

const empty = { name: "", type: "", breed: "", age: "", imageUrl: "" };

export default function Pets() {
  const [pets, setPets] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const res = await API.get("/pets");
      setPets(res.data);
    } catch { setMsg("❌ Failed to load pets"); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      if (editing) {
        const res = await API.put(`/pets/${editing}`, form);
        const updated = res.data.pet || res.data;
        setPets(pets.map(p => p._id === editing ? updated : p));
        setMsg("✅ Pet updated");
      } else {
        const res = await API.post("/pets", form);
        const added = res.data.pet || res.data;
        setPets([...pets, added]);
        setMsg("✅ Pet added");
      }
      setForm(empty);
      setEditing(null);
    } catch (err) {
      setMsg("❌ " + (err.response?.data?.error || "Failed to save pet"));
    }
  };

  const startEdit = (pet) => {
    setEditing(pet._id);
    setForm({ name: pet.name, type: pet.type, breed: pet.breed || "", age: pet.age || "", imageUrl: pet.imageUrl || "" });
    setMsg("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => { setEditing(null); setForm(empty); setMsg(""); };

  const deletePet = async (id) => {
    if (!confirm("Delete this pet?")) return;
    try {
      await API.delete(`/pets/${id}`);
      setPets(pets.filter(p => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete pet");
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Pets ({pets.length})</h2>

      {/* Form */}
      <div style={formCard}>
        <h3 style={{ marginBottom: "16px" }}>{editing ? "✏️ Edit Pet" : "➕ Add New Pet"}</h3>
        <form onSubmit={handleSubmit}>
          <div style={formGrid}>
            <div style={fieldGroup}>
              <label style={label}>Name *</label>
              <input value={form.name} onChange={set("name")} style={inputStyle} placeholder="e.g. Buddy" required />
            </div>
            <div style={fieldGroup}>
              <label style={label}>Type *</label>
              <select value={form.type} onChange={set("type")} style={inputStyle} required>
                <option value="">Select type</option>
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="bird">Bird</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div style={fieldGroup}>
              <label style={label}>Breed</label>
              <input value={form.breed} onChange={set("breed")} style={inputStyle} placeholder="e.g. Labrador" />
            </div>
            <div style={fieldGroup}>
              <label style={label}>Age (years)</label>
              <input type="number" min="0" value={form.age} onChange={set("age")} style={inputStyle} placeholder="e.g. 3" />
            </div>
            <div style={{ ...fieldGroup, gridColumn: "1 / -1" }}>
              <label style={label}>Image URL</label>
              <input value={form.imageUrl} onChange={set("imageUrl")} style={inputStyle} placeholder="https://example.com/dog.jpg" />
              {form.imageUrl && (
                <img src={form.imageUrl} alt="preview" style={{ marginTop: "8px", height: "80px", borderRadius: "6px", objectFit: "cover" }}
                  onError={e => e.target.style.display = "none"} />
              )}
            </div>
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
            <button type="submit" style={btnPrimary}>{editing ? "Update Pet" : "Add Pet"}</button>
            {editing && <button type="button" onClick={cancelEdit} style={btnSecondary}>Cancel</button>}
          </div>
        </form>
        {msg && <p style={{ marginTop: "12px", color: msg.includes("❌") ? "red" : "green", fontSize: "14px" }}>{msg}</p>}
      </div>

      {/* Pet Cards */}
      {pets.length === 0 ? (
        <p style={{ color: "#888", textAlign: "center", marginTop: "40px" }}>No pets added yet.</p>
      ) : (
        <div style={petGrid}>
          {pets.map(p => (
            <div key={p._id} style={petCard}>
              <div style={imgWrapper}>
                {p.imageUrl
                  ? <img src={p.imageUrl} alt={p.name} style={imgStyle} onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  : null}
                <div style={{ ...imgFallback, display: p.imageUrl ? "none" : "flex" }}>
                  {p.type === "dog" ? "🐶" : p.type === "cat" ? "🐱" : p.type === "bird" ? "🐦" : "🐾"}
                </div>
              </div>
              <div style={{ padding: "12px" }}>
                <h4 style={{ margin: "0 0 4px" }}>{p.name}</h4>
                <p style={{ color: "#666", fontSize: "13px", margin: "0 0 2px" }}>{p.type} {p.breed ? `· ${p.breed}` : ""}</p>
                {p.age ? <p style={{ color: "#999", fontSize: "12px", margin: 0 }}>Age: {p.age} yrs</p> : null}
              </div>
              <div style={{ display: "flex", gap: "8px", padding: "0 12px 12px" }}>
                <button onClick={() => startEdit(p)} style={{ ...btnSecondary, flex: 1 }}>Edit</button>
                <button onClick={() => deletePet(p._id)} style={{ ...btnDanger, flex: 1 }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const formCard = { background: "#fff", padding: "24px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: "28px" };
const formGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" };
const fieldGroup = { display: "flex", flexDirection: "column", gap: "4px" };
const label = { fontSize: "13px", fontWeight: "600", color: "#555" };
const inputStyle = { padding: "9px 12px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "14px" };
const btnPrimary = { padding: "9px 20px", background: "#111", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" };
const btnSecondary = { padding: "6px 12px", borderRadius: "5px", border: "1px solid #ddd", cursor: "pointer", fontSize: "13px", background: "#f5f5f5" };
const btnDanger = { padding: "6px 12px", borderRadius: "5px", border: "none", cursor: "pointer", fontSize: "13px", background: "#ff4444", color: "#fff" };
const petGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px" };
const petCard = { background: "#fff", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", overflow: "hidden" };
const imgWrapper = { position: "relative", height: "140px", background: "#f5f5f5" };
const imgStyle = { width: "100%", height: "100%", objectFit: "cover" };
const imgFallback = { width: "100%", height: "100%", alignItems: "center", justifyContent: "center", fontSize: "50px" };
