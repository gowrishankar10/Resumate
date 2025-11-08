const express = require("express");
const User = require("../models/User");
const InterviewQuestion = require("../models/InterviewQuestion");
const PaymentLog = require("../models/PaymentLog");
const { authenticateAdmin } = require("../middleware/admin");

const router = express.Router();

// All routes require admin authentication
router.use(authenticateAdmin);

// Get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
});

// Get all interview questions
router.get("/questions", async (req, res) => {
  try {
    const questions = await InterviewQuestion.find().sort({ createdAt: -1 });
    res.json({ questions });
  } catch (error) {
    res.status(500).json({ message: "Error fetching questions", error: error.message });
  }
});

// Create interview question
router.post("/questions", async (req, res) => {
  try {
    const question = new InterviewQuestion(req.body);
    await question.save();
    res.status(201).json({ question });
  } catch (error) {
    res.status(500).json({ message: "Error creating question", error: error.message });
  }
});

// Update interview question
router.put("/questions/:id", async (req, res) => {
  try {
    const question = await InterviewQuestion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({ question });
  } catch (error) {
    res.status(500).json({ message: "Error updating question", error: error.message });
  }
});

// Delete interview question
router.delete("/questions/:id", async (req, res) => {
  try {
    const question = await InterviewQuestion.findByIdAndDelete(req.params.id);

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({ message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting question", error: error.message });
  }
});

// Get payment logs
router.get("/payments", async (req, res) => {
  try {
    const payments = await PaymentLog.find()
      .populate("userId", "email name")
      .sort({ createdAt: -1 });
    res.json({ payments });
  } catch (error) {
    res.status(500).json({ message: "Error fetching payments", error: error.message });
  }
});

module.exports = router;

