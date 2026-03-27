const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/appointmentDB").then(async () => {
  const Appt = mongoose.model("Appt", new mongoose.Schema({}, { strict: false }), "appointments");
  const result = await Appt.deleteMany({});
  console.log(`Cleared ${result.deletedCount} old bookings`);
  mongoose.disconnect();
}).catch(e => console.log("Error:", e.message));
