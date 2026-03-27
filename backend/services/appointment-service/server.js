const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Prevent crashes from unhandled rejections
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err.message);
});
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err.message);
});

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/appointmentDB")
  .then(() => console.log("Appointment DB Connected"))
  .catch(err => console.error("DB Error:", err.message));

const appointmentSchema = new mongoose.Schema({
  ownerName:   { type: String, default: "" },
  contact:     { type: String, default: "" },
  petName:     { type: String, default: "" },
  age:         { type: String, default: "" },
  date:        { type: String, default: "" },
  service:     { type: String, default: "" },
  amount:      { type: Number, default: 0 },
  createdAt:   { type: Date, default: Date.now }
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

app.get("/", (req, res) => res.send("Appointment Service Working"));

// GET ALL
app.get("/appointments", async (req, res) => {
  try {
    const list = await Appointment.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error("GET /appointments error:", err.message);
    res.status(500).json({ error: "Error fetching appointments" });
  }
});

// GET ONE
app.get("/appointments/:id", async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ error: "Not found" });
    res.json(appt);
  } catch (err) {
    console.error("GET /appointments/:id error:", err.message);
    res.status(500).json({ error: "Error fetching appointment" });
  }
});

// CREATE
app.post("/appointments", async (req, res) => {
  try {
    console.log("Booking received:", req.body);
    const appt = new Appointment(req.body);
    const saved = await appt.save();
    res.status(201).json({ message: "Appointment Booked", appointment: saved });
  } catch (err) {
    console.error("POST /appointments error:", err.message);
    res.status(500).json({ error: "Error booking appointment", details: err.message });
  }
});

// DELETE
app.delete("/appointments/:id", async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndDelete(req.params.id);
    if (!appt) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Appointment Deleted" });
  } catch (err) {
    console.error("DELETE /appointments/:id error:", err.message);
    res.status(500).json({ error: "Error deleting appointment" });
  }
});

app.listen(3003, () => console.log("Appointment Service running on http://localhost:3003"));
