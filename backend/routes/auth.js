const express = require("express");
const userSchema = require("../models/user.js")

const router = express.Router();

router.post('/signup', async (req, res) => {

  try {
    const { username, email, password, role, department } = req.body;
    await userSchema.create({ username, email, password, role, department });

    res.status(201).json({ message: "user created successfully" });
  }
  catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "signup error", error: error.message });
  }
});

router.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  try {
    const { token, user } = await userSchema.matchPassword(email, password);
    if (!token) {
      return res.status(401).json({ error: "Invalid credentials" });

    }
    console.log("token here", token);
    res.cookie("token", token);
    res.status(201).json({
      message: "Signin successfully", user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        department: user.department,
      },
    })
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({ message: "Signup failed", error: error.message });
  }
})

module.exports = router;
