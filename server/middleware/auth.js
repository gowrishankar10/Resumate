const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

exports.requirePremium = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user.subscription?.isActive || !user.subscription?.expiresAt) {
      return res.status(403).json({ message: "Premium subscription required" });
    }

    const isActive = new Date(user.subscription.expiresAt) > new Date();
    
    if (!isActive) {
      return res.status(403).json({ message: "Subscription expired" });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Error checking subscription" });
  }
};

