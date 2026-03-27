import Navbar from "../components/navbar";

export default function MainLayout({ children }) {
  return (
    <div style={containerStyle}>
      
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div style={contentStyle}>
        {children}
      </div>

      {/* Footer */}
      <footer style={footerStyle}>
        <p>© 2026 Pet Care System 🐾</p>
      </footer>

    </div>
  );
}

/* Styles */

const containerStyle = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
};

const contentStyle = {
  flex: 1,
  maxWidth: "1200px",
  margin: "0 auto",
  width: "100%",
  padding: "20px",
};

const footerStyle = {
  textAlign: "center",
  padding: "15px",
  background: "#111",
  color: "#fff",
};