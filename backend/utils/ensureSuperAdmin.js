
const User = require("../models/user.js");

async function ensureSuperAdmin() {
  const existing = await User.findOne({ role: "superadmin" });
  if (!existing) {
    await User.create({
      username: "SuperAdmin",
      email: process.env.SUPERADMIN_EMAIL,
      password: process.env.SUPERADMIN_PASSWORD,
      role: "superadmin",
      department: "general", // or "all" if you're using that concept
    });
    console.log("🛡️ Superadmin created");
  } else {
    console.log("✅ Superadmin already exists");
  }
}

module.exports = ensureSuperAdmin;
