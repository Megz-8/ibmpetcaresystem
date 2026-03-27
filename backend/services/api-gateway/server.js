const express = require("express");
const axios = require("axios");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = "petcare_secret_key_2026";

// ================= MONGODB (bookings) =================
mongoose.connect("mongodb://127.0.0.1:27017/appointmentDB")
  .then(() => console.log("Booking DB Connected"))
  .catch(err => console.log("Booking DB Error:", err));

const Booking = mongoose.model("Booking", new mongoose.Schema({
  ownerName: { type: String, default: "" },
  contact:   { type: String, default: "" },
  petName:   { type: String, default: "" },
  age:       { type: String, default: "" },
  date:      { type: String, default: "" },
  service:   { type: String, default: "" },
  amount:    { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
}, { collection: "bookings" }));

// ================= CONFIG =================
const SERVICES = {
  users: "http://localhost:3001",
  pets:  "http://localhost:3002",
};

const api = axios.create({ timeout: 5000 });

// ================= AUTH MIDDLEWARE =================
const requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Login required" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
};

const requireAdmin = (req, res, next) => {
  requireAuth(req, res, () => {
    if (req.user.role !== "admin") return res.status(403).json({ error: "Admin access required" });
    next();
  });
};

// ================= ERROR HANDLER =================
const handleError = (res, error, message = "Error") => {
  console.error(message, error.message);
  const status = error.response?.status || 500;
  res.status(status).json({ error: message, details: error.response?.data || error.message });
};

// ================= ROOT =================
app.get("/", (req, res) => res.json({ message: "API Gateway Working", version: "1.0.0" }));

// ================= AUTH (public) =================
app.post("/api/auth/register", async (req, res) => {
  try {
    const response = await api.post(`${SERVICES.users}/auth/register`, req.body);
    res.status(201).json(response.data);
  } catch (error) { handleError(res, error, "Error registering user"); }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const response = await api.post(`${SERVICES.users}/auth/login`, req.body);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error logging in"); }
  } catch (error) { handleError(res, error, "Error fetching user"); }
});

app.post("/api/users", requireAdmin, async (req, res) => {
  try {
    const response = await api.post(`${SERVICES.users}/users`, req.body);
    res.status(201).json(response.data);
  } catch (error) { handleError(res, error, "Error creating user"); }
});

app.put("/api/users/:id", requireAdmin, async (req, res) => {
  try {
    const response = await api.put(`${SERVICES.users}/users/${req.params.id}`, req.body);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error updating user"); }
});

app.delete("/api/users/:id", requireAdmin, async (req, res) => {
  try {
    const response = await api.delete(`${SERVICES.users}/users/${req.params.id}`);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error deleting user"); }
});

// ================= PETS (public read, admin write) =================
app.get("/api/pets", async (req, res) => {
  try {
    const response = await api.get(`${SERVICES.pets}/pets`);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error fetching pets"); }
});

app.post("/api/pets", requireAdmin, async (req, res) => {
  try {
    const response = await api.post(`${SERVICES.pets}/pets`, req.body);
    res.status(201).json(response.data);
  } catch (error) { handleError(res, error, "Error creating pet"); }
});

app.put("/api/pets/:id", requireAdmin, async (req, res) => {
  try {
    const response = await api.put(`${SERVICES.pets}/pets/${req.params.id}`, req.body);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error updating pet"); }
});

app.delete("/api/pets/:id", requireAdmin, async (req, res) => {
  try {
    const response = await api.delete(`${SERVICES.pets}/pets/${req.params.id}`);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error deleting pet"); }
});

// ================= BOOKINGS (auth required) =================
app.get("/api/bookings", requireAuth, async (req, res) => {
  try {
    const response = await api.get(`${SERVICES.appointments}/appointments`);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error fetching bookings"); }
});

app.post("/api/bookings", requireAuth, async (req, res) => {
  try {
    const response = await api.post(`${SERVICES.appointments}/appointments`, req.body);
    res.status(201).json(response.data);
  } catch (error) { handleError(res, error, "Error creating booking"); }
});

app.delete("/api/bookings/:id", requireAuth, async (req, res) => {
  try {
    const response = await api.delete(`${SERVICES.appointments}/appointments/${req.params.id}`);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error deleting booking"); }
});

// ================= RATINGS (public read, auth to submit) =================
app.get("/api/ratings", async (req, res) => {
  try {
    const response = await api.get(`${SERVICES.ratings}/ratings`);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error fetching ratings"); }
});

app.post("/api/ratings", requireAuth, async (req, res) => {
  try {
    const response = await api.post(`${SERVICES.ratings}/ratings`, req.body);
    res.status(201).json(response.data);
  } catch (error) { handleError(res, error, "Error adding rating"); }
});

// ================= NOTIFICATIONS =================
app.get("/api/notifications", requireAdmin, async (req, res) => {
  try {
    const response = await api.get(`${SERVICES.notifications}/notifications`);
    res.json(response.data);
  } catch (error) { handleError(res, error, "Error fetching notifications"); }
});

app.post("/api/notify", requireAuth, async (req, res) => {
  try {
    const response = await api.post(`${SERVICES.notifications}/notify`, req.body);
    res.status(201).json(response.data);
  } catch (error) { handleError(res, error, "Error sending notification"); }
});

// ================= START SERVER =================
app.listen(3000, () => console.log("API Gateway running on http://localhost:3000"));
