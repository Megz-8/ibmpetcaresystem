import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Rating() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [userRating, setUserRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [reviews, setReviews] = useState([
    { name: "Sarah M.", rating: 5, comment: "Best pet care service! Highly recommended." },
    { name: "John D.", rating: 5, comment: "Professional & reliable. My dog loves it!" },
    { name: "Emma W.", rating: 5, comment: "Amazing experience! Will book again." },
  ]);

  const handleSubmit = () => {
    if (!user) return navigate("/login");
    if (userRating === 0) return alert("Please select a rating first!");

    const comment = prompt("Share your experience (optional):");
    setReviews([...reviews, { name: user.name, rating: userRating, comment: comment || "Great service!" }]);
    setUserRating(0);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={titleStyle}>⭐ Rate Our Service</h1>
      <p style={{ textAlign: "center", fontSize: "16px", color: "#666", marginBottom: "40px" }}>
        Your feedback helps us improve! Rate your experience with Pet Care System.
      </p>

      {/* RATING FORM */}
      <div style={formContainerStyle}>
        <div style={ratingBoxStyle}>
          <h2>How would you rate us?</h2>
          <div style={{ display: "flex", justifyContent: "center", gap: "15px", fontSize: "50px", margin: "20px 0" }}>
            {[1, 2, 3, 4, 5].map(star => (
              <span
                key={star}
                onClick={() => setUserRating(star)}
                style={{ cursor: "pointer", opacity: star <= userRating ? 1 : 0.3, transition: "0.2s", transform: star <= userRating ? "scale(1.2)" : "scale(1)", display: "inline-block" }}
              >
                ⭐
              </span>
            ))}
          </div>

          {userRating > 0 && (
            <p style={{ textAlign: "center", color: "#4caf50", fontWeight: "bold", fontSize: "18px" }}>
              You selected {userRating} / 5 stars
            </p>
          )}

          <button onClick={handleSubmit} style={submitBtnStyle}>
            {user ? "Submit Rating" : "Login to Submit"}
          </button>

          {!user && (
            <p style={{ textAlign: "center", marginTop: "10px", color: "#888", fontSize: "14px" }}>
              🔒 You need to{" "}
              <span onClick={() => navigate("/login")} style={{ color: "#111", cursor: "pointer", fontWeight: "bold" }}>login</span>
              {" "}to submit a rating
            </p>
          )}

          {submitted && (
            <p style={{ textAlign: "center", color: "#4caf50", fontWeight: "bold", marginTop: "10px" }}>
              ✅ Thank you for your feedback!
            </p>
          )}
        </div>
      </div>

      {/* REVIEWS */}
      <div style={{ marginTop: "60px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Recent Reviews ({reviews.length})</h2>
        <div style={reviewsGridStyle}>
          {reviews.map((review, i) => (
            <div key={i} style={reviewCardStyle}>
              <div style={{ fontSize: "24px", marginBottom: "10px" }}>{"⭐".repeat(review.rating)}</div>
              <p style={{ fontWeight: "bold", marginBottom: "5px" }}>{review.name}</p>
              <p style={{ fontSize: "14px", color: "#555", fontStyle: "italic" }}>"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div style={statsContainerStyle}>
        <div style={statCardStyle}><h3 style={{ fontSize: "32px", margin: "0 0 10px" }}>{reviews.length}</h3><p style={{ color: "#ccc", margin: 0 }}>Total Reviews</p></div>
        <div style={statCardStyle}><h3 style={{ fontSize: "32px", margin: "0 0 10px" }}>{(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)}</h3><p style={{ color: "#ccc", margin: 0 }}>Average Rating</p></div>
        <div style={statCardStyle}><h3 style={{ fontSize: "32px", margin: "0 0 10px" }}>100%</h3><p style={{ color: "#ccc", margin: 0 }}>Happy Customers</p></div>
      </div>
    </div>
  );
}

const titleStyle = { textAlign: "center", fontSize: "36px", marginBottom: "10px" };
const formContainerStyle = { maxWidth: "600px", margin: "0 auto 40px", display: "flex", justifyContent: "center" };
const ratingBoxStyle = { padding: "40px", background: "linear-gradient(135deg, #fff9e6 0%, #fffbf0 100%)", border: "3px solid #ffc107", borderRadius: "15px", textAlign: "center", boxShadow: "0 8px 20px rgba(255,193,7,0.2)", width: "100%" };
const submitBtnStyle = { padding: "12px 30px", background: "#ffc107", color: "#111", border: "none", borderRadius: "25px", cursor: "pointer", fontWeight: "bold", fontSize: "16px", marginTop: "20px" };
const reviewsGridStyle = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" };
const reviewCardStyle = { padding: "20px", borderRadius: "10px", background: "#f9f9f9", border: "1px solid #e0e0e0", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" };
const statsContainerStyle = { marginTop: "60px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" };
const statCardStyle = { padding: "30px", textAlign: "center", background: "#111", color: "#fff", borderRadius: "10px" };
