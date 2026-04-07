const jwt = require('jsonwebtoken');
require('dotenv').config()

const verifyToken = (req, res, next) => {
  // Get token from header
  const header = req.headers['authorization'];
  // Check token exists
  if (!header) {
    return res.status(401).send("Token required");
  }
  // Extract token
  const token = header.split(' ')[1];
  // Verify token
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).send("Invalid token");
    }
    // Save user data
    req.user = decoded;
    // Go to next function
    next();
  });
};

module.exports = verifyToken;
