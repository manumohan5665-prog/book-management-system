
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protect routes using JWT
const protect = async (req, res, next) => {
  try {
    // 1. Get Authorization header
    const authHeader = req.headers.authorization;

    // 2. Check whether token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token provided"
      });
    }

    // 3. Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token provided"
      });
    }

    // 4. Verify JWT token
    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token"
      });
    }

    // 5. Find the user in MongoDB
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User no longer exists"
      });
    }

    // 6. Attach user information to request
    req.user = user;

    // 7. Continue to the next middleware or route
    next();

  } catch (error) {
    console.error("Authentication Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error during authentication"
    });
  }
};

// Check whether the logged-in user has permission
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You do not have permission"
      });
    }

    next();
  };
};

module.exports = { protect, authorizeRoles };