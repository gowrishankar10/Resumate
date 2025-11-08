const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema({
  degree: String,
  institution: String,
  year: String,
});

const experienceSchema = new mongoose.Schema({
  title: String,
  company: String,
  duration: String,
  description: String,
});

const projectSchema = new mongoose.Schema({
  name: String,
  description: String,
  technologies: [String],
});

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: String,
    skills: [String],
    education: [educationSchema],
    experience: [experienceSchema],
    projects: [projectSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Resume", resumeSchema);

