const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/petDB")
  .then(() => console.log("Pet DB Connected"))
  .catch(err => console.log(err));

const Pet = mongoose.model("Pet", new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  breed: { type: String, default: "" },
  age: { type: Number, default: 0 },
  imageUrl: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
}));

app.get("/", (req, res) => res.send("Pet Service Working"));

// GET ALL
app.get("/pets", async (req, res) => {
  try {
    const pets = await Pet.find();
    res.json(pets);
  } catch { res.status(500).json({ error: "Error fetching pets" }); }
});

// GET ONE
app.get("/pets/:id", async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ error: "Pet not found" });
    res.json(pet);
  } catch { res.status(500).json({ error: "Error fetching pet" }); }
});

// ADD
app.post("/pets", async (req, res) => {
  try {
    const pet = new Pet(req.body);
    await pet.save();
    res.status(201).json({ message: "Pet Added", pet });
  } catch (err) {
    res.status(500).json({ error: "Error adding pet", details: err.message });
  }
});

// UPDATE
app.put("/pets/:id", async (req, res) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pet) return res.status(404).json({ error: "Pet not found" });
    res.json({ message: "Pet Updated", pet });
  } catch { res.status(500).json({ error: "Error updating pet" }); }
});

// DELETE
app.delete("/pets/:id", async (req, res) => {
  try {
    const pet = await Pet.findByIdAndDelete(req.params.id);
    if (!pet) return res.status(404).json({ error: "Pet not found" });
    res.json({ message: "Pet Deleted" });
  } catch { res.status(500).json({ error: "Error deleting pet" }); }
});

app.listen(3002, () => console.log("Pet Service running on http://localhost:3002"));
