const express = require("express");
const Resume = require("../models/Resume");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Get all resumes for user
router.get("/", authenticate, async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({
      updatedAt: -1,
    });
    res.json({ resumes });
  } catch (error) {
    res.status(500).json({ message: "Error fetching resumes", error: error.message });
  }
});

// Get single resume
router.get("/:id", authenticate, async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    res.json({ resume });
  } catch (error) {
    res.status(500).json({ message: "Error fetching resume", error: error.message });
  }
});

// Create resume
router.post("/", authenticate, async (req, res) => {
  try {
    const resumeData = { ...req.body, userId: req.user._id };
    const resume = new Resume(resumeData);
    await resume.save();
    res.status(201).json({ resume });
  } catch (error) {
    res.status(500).json({ message: "Error creating resume", error: error.message });
  }
});

// Update resume
router.put("/:id", authenticate, async (req, res) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    res.json({ resume });
  } catch (error) {
    res.status(500).json({ message: "Error updating resume", error: error.message });
  }
});

// Delete resume
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting resume", error: error.message });
  }
});

module.exports = router;

