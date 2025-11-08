const express = require("express");
const InterviewQuestion = require("../models/InterviewQuestion");
const { authenticate, requirePremium } = require("../middleware/auth");

const router = express.Router();

// Get questions by role (premium feature)
router.get("/questions/:role", authenticate, async (req, res) => {
  try {
    const { role } = req.params;
    
    // Get first 3 questions for free users, all for premium
    const user = req.user;
    const User = require("../models/User");
    const userData = await User.findById(user._id);
    const isPremium = userData?.subscription?.isActive && 
                     new Date(userData.subscription.expiresAt) > new Date();

    let questions;
    if (isPremium) {
      questions = await InterviewQuestion.find({ role }).sort({ createdAt: -1 });
    } else {
      questions = await InterviewQuestion.find({ role }).limit(3).sort({ createdAt: -1 });
    }

    res.json({ questions, isPremium });
  } catch (error) {
    res.status(500).json({ message: "Error fetching questions", error: error.message });
  }
});

// Get all questions (admin only)
router.get("/all", authenticate, requirePremium, async (req, res) => {
  try {
    const questions = await InterviewQuestion.find().sort({ createdAt: -1 });
    res.json({ questions });
  } catch (error) {
    res.status(500).json({ message: "Error fetching questions", error: error.message });
  }
});

module.exports = router;

