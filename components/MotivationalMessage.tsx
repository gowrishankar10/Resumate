"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Target, Rocket, Star } from "lucide-react";
import { useState, useEffect } from "react";

const messages = [
  {
    icon: Rocket,
    text: "You're on fire! Keep building your career! 🚀",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Target,
    text: "Every resume is a step closer to your dream job! 🎯",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Star,
    text: "Your dedication is inspiring! ⭐",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Sparkles,
    text: "You're doing amazing! Keep it up! ✨",
    color: "from-purple-500 to-pink-500",
  },
];

export function MotivationalMessage({ trigger }: { trigger: number }) {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger > 0) {
      setCurrentMessage(Math.floor(Math.random() * messages.length));
      setShow(true);
      const timer = setTimeout(() => setShow(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  const message = messages[currentMessage];
  const Icon = message.icon;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full px-6 py-3 flex items-center gap-3 shadow-lg border border-gray-200"
        >
          <div className={`w-10 h-10 bg-gradient-to-br ${message.color} rounded-full flex items-center justify-center`}>
            <Icon className="text-white" size={20} />
          </div>
          <span className="text-gray-900 font-medium">{message.text}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

