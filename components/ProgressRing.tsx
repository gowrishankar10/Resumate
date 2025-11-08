"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  label?: string;
  showCheckmark?: boolean;
}

export function ProgressRing({ progress, size = 80, strokeWidth = 8, label, showCheckmark = false }: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C49A" />
            <stop offset="100%" stopColor="#4AE3B5" />
          </linearGradient>
        </defs>
      </svg>
      {showCheckmark && progress === 100 ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute"
        >
          <CheckCircle2 className="text-primary" size={size * 0.6} />
        </motion.div>
      ) : (
        <div className="absolute text-center">
          <div className="text-lg font-bold text-gray-900">{Math.round(progress)}%</div>
          {label && <div className="text-xs text-gray-600">{label}</div>}
        </div>
      )}
    </div>
  );
}

