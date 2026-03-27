const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/ratingDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("✅ Rating DB Connected"))
  .catch(err => console.error("❌ DB Connection Error:", err.message));

// ✅ Schema with validation
const RatingSchema = new mongoose.Schema({
  petId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, maxlength: 500 },
  createdAt: { type: Date, default: Date.now }
});

const Rating = mongoose.model("Rating", RatingSchema);

// ✅ Error handler helper
const handleError = (res, err, message) => {
  console.error(message, err.message);
  res.status(500).json({ error: message, details: err.message });
};

// ROOT TEST
app.get("/", (req, res) => {
  res.send("Rating Service Working");
});

// ================= SUMMARY (Aggregation) =================
app.get("/ratings/summary/stats", async (req, res) => {
  try {
    const stats = await Rating.aggregate([
      {
        $group: {
          _id: null,
          totalReviews: { $sum: 1 },
          averageRating: { $avg: "$rating" }
        }
      }
    ]);

    if (stats.length === 0) {
      return res.json({ totalReviews: 0, averageRating: 0, happyCustomers: "0%" });
    }

    res.json({
      totalReviews: stats[0].totalReviews,
      averageRating: stats[0].averageRating.toFixed(1),
      happyCustomers: "100%" // placeholder, adjust logic if needed
    });
  } catch (err) {
    handleError(res, err, "Error fetching summary");
  }
});

// ================= GET ALL (with pagination) =================
app.get("/ratings", async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  try {
    const ratings = await Rating.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json(ratings);
  } catch (err) {
    handleError(res, err, "Error fetching ratings");
  }
});

// ================= GET BY PET =================
app.get("/ratings/pet/:petId", async (req, res) => {
  try {
    const ratings = await Rating.find({ petId: req.params.petId }).sort({ createdAt: -1 });
    res.json(ratings);
  } catch (err) {
    handleError(res, err, "Error fetching pet ratings");
  }
});

// ================= GET SINGLE =================
app.get("/ratings/:id", async (req, res) => {
  try {
    const rating = await Rating.findById(req.params.id);
    if (!rating) return res.status(404).json({ error: "Rating not found" });
    res.json(rating);
  } catch (err) {
    handleError(res, err, "Error fetching rating");
  }
});

// ================= CREATE =================
app.post("/ratings", async (req, res) => {
  try {
    console.log("Incoming Data:", req.body); // 👀 check this
    const newRating = new Rating(req.body);
    const saved = await newRating.save();
    console.log("Saved:", saved); // 👀 check this
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating rating:", err);
    res.status(500).json({ error: "Error creating rating", details: err.message });
  }
});


// ================= UPDATE =================
app.put("/ratings/:id", async (req, res) => {
  try {
    const updated = await Rating.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: "Rating not found" });
    res.json(updated);
  } catch (err) {
    handleError(res, err, "Error updating rating");
  }
});

// ================= DELETE =================
app.delete("/ratings/:id", async (req, res) => {
  try {
    const deleted = await Rating.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Rating not found" });
    res.json({ message: "Rating deleted successfully" });
  } catch (err) {
    handleError(res, err, "Error deleting rating");
  }
});

const PORT = 3005;
app.listen(PORT, () => {
  console.log(`🚀 Rating Service running on - http://localhost:${PORT}`);
});
