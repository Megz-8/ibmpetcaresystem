const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

mongoose.connect("mongodb://127.0.0.1:27017/userDB")
  .then(() => console.log("Connected to DB"))
  .catch(err => { console.error(err); process.exit(1); });

const User = mongoose.model("User", new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: { type: String, default: "" },
  address: { type: String, default: "" },
  role: { type: String, default: "user" },
  createdAt: { type: Date, default: Date.now }
}));

async function seed() {
  const email = "admin@petcare.com";
  const existing = await User.findOne({ email });

  if (existing) {
    console.log("Admin already exists:", email);
    process.exit(0);
  }

  const password = await bcrypt.hash("admin123", 10);
  await User.create({ name: "Admin", email, password, role: "admin" });

  console.log("✅ Admin created!");
  console.log("   Email:    admin@petcare.com");
  console.log("   Password: admin123");
  process.exit(0);
}

seed();
