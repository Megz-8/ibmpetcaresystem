import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addBooking, fetchBookings } from "../services/bookingservice";
import { formatDate } from "../utils/formatDate";
import { useAuth } from "../context/AuthContext";

export default function Bookings() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState({ ownerName: "", contact: "", petName: "", age: "", date: "", service: "", amount: 0 });
  const [bookings, setBookings] = useState([]);
  const [receipt, setReceipt] = useState(null);
  const [message, setMessage] = useState("");

  const services = [
    { label: "Select Service", value: "", price: 0 },
    { label: "Grooming", value: "Grooming", price: 2500 },
    { label: "Vaccination", value: "Vaccination", price: 499 },
    { label: "Checkup", value: "Checkup", price: 100 },
    { label: "Boarding", value: "Boarding", price: 5 },
  ];

  const getServicePrice = (service) => services.find(s => s.value === service)?.price || 0;

  useEffect(() => { if (user) loadBookings(); }, [user]);

  const loadBookings = async () => {
    try {
      const res = await fetchBookings();
      setBookings(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error("Could not load bookings:", err);
      setBookings([]);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!data.ownerName || !data.contact || !data.petName || !data.age || !data.date)
      return setMessage("❌ Please fill all fields");
    if (!/^\d{10}$/.test(data.contact))
      return setMessage("❌ Enter valid 10-digit contact number");
    if (data.age <= 0)
      return setMessage("❌ Invalid pet age");
    if (!data.service)
      return setMessage("❌ Please choose a service");

    const amount = getServicePrice(data.service);
    const count = bookings.filter(b => b.date === data.date).length;
    if (count >= 5) return setMessage("❌ Slots full for this date");

    const duplicate = bookings.find(b => b.petName === data.petName && b.date === data.date);
    if (duplicate) return setMessage("❌ This pet is already booked for that date");

    try {
      const bookingPayload = { ...data, amount };
      await addBooking(bookingPayload);
      setReceipt({ ...bookingPayload, bookingId: "BK" + Date.now() });
      setMessage("✅ Booking successful");
      await loadBookings();
      setData({ ownerName: "", contact: "", petName: "", age: "", date: "", service: "", amount: 0 });
    } catch (err) {
      const errorMsg = err?.response?.data?.error || err?.message || "unknown error";
      setMessage(`❌ Something went wrong: ${errorMsg}`);
    }
  };

  // Not logged in — show gate
  if (!user) {
    return (
      <div style={gateWrapper}>
        <div style={gateCard}>
          <div style={{ fontSize: "50px", marginBottom: "15px" }}>🔒</div>
          <h2 style={{ marginBottom: "10px" }}>Login Required</h2>
          <p style={{ color: "#666", marginBottom: "25px" }}>
            You need to be logged in to book a pet service.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            <button onClick={() => navigate("/login")} style={btnDark}>Login</button>
            <button onClick={() => navigate("/register")} style={btnOutline}>Register</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>Pet Booking 🐾</h1>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input placeholder="Owner Name" value={data.ownerName} onChange={e => setData({ ...data, ownerName: e.target.value })} style={inputStyle} />
        <input placeholder="Contact Number" value={data.contact} onChange={e => setData({ ...data, contact: e.target.value })} style={inputStyle} />
        <input placeholder="Pet Name" value={data.petName} onChange={e => setData({ ...data, petName: e.target.value })} style={inputStyle} />
        <input type="number" placeholder="Pet Age" value={data.age} onChange={e => setData({ ...data, age: e.target.value })} style={inputStyle} />
        <input type="date" min={today} value={data.date} onChange={e => setData({ ...data, date: e.target.value })} style={inputStyle} />
        <select value={data.service} onChange={e => setData({ ...data, service: e.target.value, amount: getServicePrice(e.target.value) })} style={inputStyle}>
          {services.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <input type="text" placeholder="Amount" value={data.amount ? `Rs.${data.amount}` : ""} disabled style={{ ...inputStyle, background: "#f8f8f8" }} />
        <button type="submit" style={btnDark}>Book Now</button>
      </form>

      {message && <p style={{ marginTop: "10px", color: message.includes("❌") ? "red" : "green" }}>{message}</p>}

      {receipt && (
        <div id="receipt" style={receiptStyle}>
          <h2>Booking Receipt 🧾</h2>
          <p><b>Booking ID:</b> {receipt.bookingId}</p>
          <p><b>Owner:</b> {receipt.ownerName}</p>
          <p><b>Contact:</b> {receipt.contact}</p>
          <p><b>Pet:</b> {receipt.petName}</p>
          <p><b>Age:</b> {receipt.age}</p>
          <p><b>Date:</b> {formatDate(receipt.date)}</p>
          <p><b>Service:</b> {receipt.service}</p>
          <p><b>Amount:</b> Rs.{receipt.amount}</p>
          <button onClick={() => window.print()} style={btnDark}>Print Receipt</button>
        </div>
      )}
    </div>
  );
}

const formStyle = { display: "flex", flexDirection: "column", gap: "10px" };
const inputStyle = { padding: "10px", borderRadius: "5px", border: "1px solid #ccc" };
const btnDark = { padding: "10px 20px", background: "#111", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" };
const btnOutline = { padding: "10px 20px", background: "transparent", color: "#111", border: "1px solid #111", borderRadius: "6px", cursor: "pointer" };
const receiptStyle = { marginTop: "30px", padding: "20px", border: "2px dashed #000", background: "#fafafa" };
const gateWrapper = { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" };
const gateCard = { textAlign: "center", padding: "50px 40px", background: "#fff", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", maxWidth: "400px", width: "100%" };
