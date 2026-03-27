import { useEffect, useState } from "react";
import { fetchPets } from "../services/petservice";

import img1 from "../assets/dog.jpeg";
import img2 from "../assets/cat.jpeg";
import img3 from "../assets/bird.jpeg";
import img4 from "../assets/dog2.jpeg";

const fallbackImages = { dog: img1, cat: img2, bird: img3 };
const allFallbacks = [img1, img2, img3, img4];
const fallbackDefault = img4;

const getPetIcon = (type) => {
  switch (type?.toLowerCase()) {
    case "dog": return "🐶";
    case "cat": return "🐱";
    case "bird": return "🐦";
    default: return "🐾";
  }
};

export default function Pets() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadPets(); }, []);

  const loadPets = async () => {
    try {
      const data = await fetchPets();
      setPets(data);
    } catch (err) {
      console.error("Error loading pets", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading pets...</h2>;

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Our Pet Services 🐾</h1>

      {pets.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>No pets available yet.</p>
      ) : (
        <div style={gridStyle}>
          {pets.map((pet) => {
            const imgSrc = pet.imageUrl
              ? pet.imageUrl
              : fallbackImages[pet.type?.toLowerCase().trim()] || allFallbacks[pets.indexOf(pet) % allFallbacks.length];

            return (
              <div key={pet._id} style={cardStyle}>
                <img
                  src={imgSrc}
                  alt={pet.name}
                  style={imageStyle}
                  onError={e => { e.target.src = fallbackDefault; }}
                />
                <div style={{ fontSize: "36px", marginBottom: "6px" }}>
                  {getPetIcon(pet.type)}
                </div>
                <h2 style={{ margin: "0 0 4px" }}>{pet.name}</h2>
                <p style={{ color: "#666", margin: "0 0 2px", textTransform: "capitalize" }}>{pet.type}</p>
                {pet.breed && <p style={{ color: "#999", fontSize: "13px", margin: 0 }}>{pet.breed}</p>}
                {pet.age ? <p style={{ color: "#bbb", fontSize: "12px", marginTop: "4px" }}>Age: {pet.age} yrs</p> : null}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const gridStyle = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" };
const cardStyle = { padding: "20px", borderRadius: "12px", background: "#fff", boxShadow: "0 6px 15px rgba(0,0,0,0.1)", textAlign: "center" };
const imageStyle = { width: "100%", height: "180px", objectFit: "cover", borderRadius: "10px", marginBottom: "10px" };
