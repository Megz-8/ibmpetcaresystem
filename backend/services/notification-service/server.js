const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/notificationDB")
.then(() => console.log("Notification DB Connected"))
.catch(err => console.log(err));

const Notification = mongoose.model("Notification", {
  userId: String,
  message: String,
  type: String,
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// ROOT TEST
app.get("/", (req, res) => {
  res.send("Notification Service Working");
});

// GET ALL NOTIFICATIONS
app.get("/notifications", async (req, res) => {
  try {
    const notifications = await Notification.find();
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: "Error fetching notifications" });
  }
});

// GET NOTIFICATIONS FOR A USER
app.get("/notifications/:userId", async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.params.userId });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: "Error fetching user notifications" });
  }
});

// CREATE/SEND NOTIFICATION
app.post("/notify", async (req, res) => {
  try {
    console.log("Notification Received:", req.body);
    const notification = new Notification(req.body);
    await notification.save();
    res.json({ message: "Notification Sent" });
  } catch (err) {
    res.status(500).json({ error: "Error sending notification" });
  }
});

// MARK NOTIFICATION AS READ
app.put("/notifications/:id/read", async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(req.params.id, { read: true });
    res.json({ message: "Notification marked as read" });
  } catch (err) {
    res.status(500).json({ error: "Error updating notification" });
  }
});

app.listen(3004, () => {
  console.log("Notification Service running on - http://localhost:3004");
});