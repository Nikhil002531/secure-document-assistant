const jwt = require("jsonwebtoken");
require("dotenv").config();

function generateJWTtoken(user) {
  const jwtSecret = process.env.JWT_SECRET_KEY;
  if (!jwtSecret) {
    console.log("JWT_SECRET_KEY is not defined")
  }

  const payload = {
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
  }

  const token = jwt.sign(payload, jwtSecret);
  return token;
}

function checkAuth(token) {
  const jwtSecret = process.env.JWT_SECRET_KEY;
  if (!jwtSecret) {
    console.log("JWT_SECRET_KEY is not defined")
  }

  const payload = jwt.verify(token, jwtSecret);
  return payload;
}

module.exports = {
  generateJWTtoken,
  checkAuth,
}
