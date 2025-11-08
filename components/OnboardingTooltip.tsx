"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

interface TooltipProps {
  title: string;
  description: string;
  position?: "top" | "bottom" | "left" | "right";
  onClose: () => void;
  show: boolean;
}

export function OnboardingTooltip({ title, description, position = "bottom", onClose, show }: TooltipProps) {
  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="fixed z-50 bg-white rounded-2xl p-4 max-w-sm shadow-2xl border border-gray-200"
        style={{
          top: position === "bottom" ? "auto" : "50%",
          bottom: position === "bottom" ? "20px" : "auto",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
            <Sparkles className="text-white" size={20} />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
            <p className="text-sm text-gray-700">{description}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

