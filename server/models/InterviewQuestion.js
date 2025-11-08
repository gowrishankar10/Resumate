const mongoose = require("mongoose");

const interviewQuestionSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["frontend", "backend", "fullstack"],
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("InterviewQuestion", interviewQuestionSchema);

