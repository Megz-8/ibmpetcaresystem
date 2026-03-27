export default function PetCard({ pet }) {
  return (
    <div className="pet-card" style={cardStyle}>
      
      {/* Image */}
      <div style={imgStyle}>
        🐾
      </div>

      {/* Content */}
      <h3>{pet.name}</h3>
      <p style={{ color: "#555" }}>{pet.type}</p>

    </div>
  );
}

/* Styles */

const cardStyle = {
  padding: "20px",
  borderRadius: "10px",
  background: "#fff",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
  transition: "0.3s",
  cursor: "pointer",
};

const imgStyle = {
  fontSize: "40px",
  marginBottom: "10px",
};

/* Hover effect */
cardStyle[":hover"] = {
  transform: "scale(1.05)"
};