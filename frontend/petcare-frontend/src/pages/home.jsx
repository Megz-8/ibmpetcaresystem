import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px" }}>
      
      {/* HERO SECTION */}
      <div style={heroStyle}>
        <h1 style={heroTitle}>
          Pet Care System 🐾
        </h1>

        <p style={heroText}>
          Book trusted pet services easily and quickly.
        </p>

        <div style={btnContainer}>
          <button
            onClick={() => navigate("/pets")}
            style={btnPrimary}
          >
            View Pets
          </button>

          <button
            onClick={() => navigate("/bookings")}
            style={btnSecondary}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div style={{ marginTop: "60px" }}>
        <h2 style={sectionTitle}>Our Features</h2>

        <div style={gridStyle}>
          
          <div style={cardStyle}>
            <h3>🐶 Pet Listings</h3>
            <p>Browse all available pets and services.</p>
          </div>

          <div style={cardStyle}>
            <h3>📅 Smart Booking</h3>
            <p>Prevents overbooking & manages slots efficiently.</p>
          </div>

          <div style={cardStyle}>
            <h3>🧾 Receipt System</h3>
            <p>Generate and print booking receipts instantly.</p>
          </div>

          <div style={cardStyle}>
            <h3>⚡ Fast & Reliable</h3>
            <p>Powered by microservices architecture.</p>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div style={footerStyle}>
        <p>© 2026 Pet Care System 🐾 | All rights reserved</p>
      </div>

    </div>
  );
}

/* Styles */

const heroStyle = {
  textAlign: "center",
  padding: "60px",
  background: "#111",
  color: "#fff",
  borderRadius: "12px",
};

const heroTitle = {
  fontSize: "42px",
  marginBottom: "15px",
};

const heroText = {
  fontSize: "18px",
  marginBottom: "25px",
};

const btnContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
};

const sectionTitle = {
  textAlign: "center",
  marginBottom: "30px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  padding: "20px",
  borderRadius: "10px",
  background: "#f5f5f5",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "0.3s",
};

const ctaStyle = {
  marginTop: "60px",
  textAlign: "center",
};

const footerStyle = {
  marginTop: "60px",
  textAlign: "center",
  color: "#777",
};

/* Buttons */

const btnPrimary = {
  padding: "12px 20px",
  background: "#fff",
  color: "#111",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const btnSecondary = {
  padding: "12px 20px",
  background: "transparent",
  color: "#fff",
  border: "1px solid #fff",
  borderRadius: "6px",
  cursor: "pointer",
};

/* Superstar Reviews */

const ratingGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginBottom: "20px",
};

const reviewCardStyle = {
  padding: "20px",
  borderRadius: "10px",
  background: "#fffbf0",
  border: "2px solid #ffc107",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(255, 193, 7, 0.2)",
};

const superstarReviews = [
  { stars: "⭐⭐⭐⭐⭐", name: "Sarah M.", comment: "Best pet care service! Highly recommended." },
  { stars: "⭐⭐⭐⭐⭐", name: "John D.", comment: "Professional & reliable. My dog loves it!" },
  { stars: "⭐⭐⭐⭐⭐", name: "Emma W.", comment: "Amazing experience! Will book again." },
];