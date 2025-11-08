"use client";

import { motion } from "framer-motion";
import { Lightbulb, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const tips = [
  {
    title: "Use Action Verbs",
    description: "Start bullet points with strong action verbs like 'Led', 'Developed', 'Implemented'",
    category: "Writing",
  },
  {
    title: "Quantify Achievements",
    description: "Include numbers and metrics. Instead of 'Improved sales', say 'Increased sales by 30%'",
    category: "Content",
  },
  {
    title: "Match Keywords",
    description: "Use keywords from the job description to improve ATS compatibility",
    category: "ATS",
  },
  {
    title: "Keep It Concise",
    description: "Limit each bullet point to 1-2 lines. Recruiters scan quickly!",
    category: "Format",
  },
  {
    title: "Tailor Your Summary",
    description: "Customize your professional summary for each job application",
    category: "Content",
  },
  {
    title: "Proofread Carefully",
    description: "Typos and grammar errors can hurt your chances. Always proofread!",
    category: "Quality",
  },
];

export function ResumeTips() {
  const [currentTip, setCurrentTip] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
          <Lightbulb className="text-white" size={20} />
        </div>
        <h3 className="text-xl font-semibold font-heading">Resume Tips</h3>
      </div>

      <div className="space-y-4">
        {tips.slice(currentTip, currentTip + 2).map((tip, index) => (
          <motion.div
            key={`${currentTip}-${index}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3 p-4 bg-white/50 rounded-xl"
          >
            <CheckCircle2 className="text-primary mt-0.5 flex-shrink-0" size={18} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-sm">{tip.title}</h4>
                <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                  {tip.category}
                </span>
              </div>
              <p className="text-sm text-gray-600">{tip.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
        <div className="flex gap-1">
          {tips.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTip(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentTip ? "bg-primary w-6" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => setCurrentTip((currentTip + 2) % tips.length)}
          className="text-sm text-primary font-medium hover:underline"
        >
          Next Tips →
        </button>
      </div>
    </motion.div>
  );
}

