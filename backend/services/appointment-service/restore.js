const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/appointmentDB").then(async () => {
  const Appt = mongoose.model("Appt", new mongoose.Schema({}, { strict: false }), "appointments");

  const oldBookings = [
    { date: "2026-04-01" },
    { date: "2026-03-31" },
    { date: "2026-03-27" },
    { date: "2026-03-28" },
    { date: "2026-03-28" },
    { date: "2026-03-31" },
    { date: "2026-03-29" },
    { date: "2026-04-01" },
    { date: "2026-04-11" },
  ].map(b => ({
    ownerName: "Unknown",
    contact: "-",
    petName: "Unknown",
    age: "-",
    service: "Unknown",
    amount: 0,
    date: b.date,
    createdAt: new Date(),
  }));

  const result = await Appt.insertMany(oldBookings);
  console.log(`Restored ${result.length} old bookings`);
  mongoose.disconnect();
}).catch(e => console.log("Error:", e.message));
