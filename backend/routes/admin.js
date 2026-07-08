const express = require("express");
const checkRole = require("../services/roleMiddleware.js");
const User = require("../models/user.js");
const router = express.Router();


router.get("/users", checkRole("superadmin", "admin"), async (req, res) => {
  const users = await User.find({}, "-password -salt");
  res.json(users);
});

module.exports = router;
