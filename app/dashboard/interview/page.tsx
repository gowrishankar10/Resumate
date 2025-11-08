"use client";

import { useState, useEffect } from "react";
import { interviewAPI } from "@/lib/api";
import { InterviewQuestion } from "@/lib/types";
import { useAuth } from "@/app/providers";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const roles = [
  { value: "frontend", label: "Frontend Developer", icon: "🎨" },
  { value: "backend", label: "Backend Developer", icon: "⚙️" },
  { value: "fullstack", label: "Full Stack Developer", icon: "🚀" },
];

export default function InterviewPrepPage() {
  const { isPremium } = useAuth();
  const [selectedRole, setSelectedRole] = useState<string>("frontend");
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [userIsPremium, setUserIsPremium] = useState(false);

  useEffect(() => {
    loadQuestions(selectedRole);
  }, [selectedRole]);

  const loadQuestions = async (role: string) => {
    setLoading(true);
    try {
      const res = await interviewAPI.getQuestions(role);
      setQuestions(res.data.questions);
      setUserIsPremium(res.data.isPremium);
    } catch (error) {
      console.error("Failed to load questions", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Interview Preparation</h1>
        <p className="text-gray-600">
          Practice with curated questions for your target role
        </p>
      </motion.div>

      {/* Role Selector */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {roles.map((role) => (
          <motion.button
            key={role.value}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedRole(role.value)}
            className={`glass rounded-xl p-6 text-left transition-all ${
              selectedRole === role.value
                ? "ring-2 ring-primary bg-primary/5"
                : "hover:shadow-lg"
            }`}
          >
            <div className="text-4xl mb-2">{role.icon}</div>
            <h3 className="text-xl font-semibold">{role.label}</h3>
          </motion.button>
        ))}
      </div>

      {/* Premium upgrade CTA removed - payment features disabled */}

      {/* Questions */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
        </div>
      ) : questions.length === 0 ? (
        <div className="glass rounded-xl p-12 text-center">
          <p className="text-gray-600">No questions available for this role yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {questions.map((question, idx) => (
              <motion.div
                key={question._id || idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="glass rounded-xl p-6 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() =>
                  setExpandedIndex(expandedIndex === idx ? null : idx)
                }
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{question.question}</h3>
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          question.difficulty === "easy"
                            ? "bg-green-100 text-green-700"
                            : question.difficulty === "medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {question.difficulty}
                      </span>
                    </div>
                    <AnimatePresence>
                      {expandedIndex === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mt-4 pt-4 border-t border-gray-200"
                        >
                          <p className="text-gray-700 whitespace-pre-wrap">
                            {question.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className="text-2xl">
                    {expandedIndex === idx ? "▼" : "▶"}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

