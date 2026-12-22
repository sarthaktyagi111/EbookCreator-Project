const jwt = require("jsonwebtoken"); // To check login tokens
const User = require("../models/User"); // To find the user in the database

// Middleware: allows only logged-in users to continue
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization; // Looks like "Bearer <token>"

  // Stop if there is no token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // Take only the token part (after "Bearer ")
    const token = authHeader.split(" ")[1];

    // Check the token is real and not expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user whose ID is inside the token, without the password
    req.user = await User.findById(decoded.id).select("-password");

    // Fix: stop if that user no longer exists
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    next(); // All good, go to the next function
  } catch (error) {
    // Token is wrong, expired, or something else failed
    console.error(error.message);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

module.exports = { protect }; // Export so routes can use it