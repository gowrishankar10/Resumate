"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Star, Zap, Target, Award } from "lucide-react";
import { useState, useEffect } from "react";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  unlocked: boolean;
}

export function AchievementBadge({ achievement, onClose }: { achievement: Achievement | null; onClose: () => void }) {
  if (!achievement) return null;

  const Icon = achievement.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.5, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.5, y: 50 }}
        className="fixed bottom-8 right-8 z-50 bg-white rounded-2xl p-6 max-w-sm shadow-2xl border border-gray-200"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, repeat: 2 }}
          className={`w-16 h-16 ${achievement.color} rounded-full flex items-center justify-center mb-4 mx-auto`}
        >
          <Icon className="text-white" size={32} />
        </motion.div>
        <h4 className="text-xl font-bold text-gray-900 text-center mb-2">{achievement.title}</h4>
        <p className="text-sm text-gray-700 text-center mb-4">{achievement.description}</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="bg-primary text-white w-full py-2 font-medium rounded-lg hover:bg-primary/90 transition-colors"
        >
          Awesome! 🎉
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}

