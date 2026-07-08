const { checkAuth } = require("../services/auth.js");

function checkForAuth(cookieName) {
  return function(req, res, next) {
    const token = req.cookies[cookieName];
    if (!token) return next();

    try {
      const userPayload = checkAuth(token);
      req.user = userPayload; // Now accessible globally
    } catch (err) {
      console.error("Invalid token:", err.message);
    }

    next();
  };
}

module.exports = { checkForAuth };
