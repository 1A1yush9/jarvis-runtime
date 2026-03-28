const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createAdmin() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/jarvis");

    const hash = await bcrypt.hash("admin123", 10);

    await User.create({
      name: "Admin",
      email: "admin@jarvis.com",
      password: hash,
      role: "admin"
    });

    console.log("✅ Admin created successfully");
    process.exit();
  } catch (err) {
    console.log("❌ Error:", err);
    process.exit();
  }
}

createAdmin();