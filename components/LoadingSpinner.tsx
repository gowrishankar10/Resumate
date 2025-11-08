"use client";

import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  showLogo?: boolean;
}

export function LoadingSpinner({ size = "md", text, showLogo = true }: LoadingSpinnerProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const letterSizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-5xl",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {showLogo ? (
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
          }}
          className={`relative ${sizes[size]} flex-shrink-0 rounded-lg bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 flex flex-col items-center justify-center shadow-md overflow-hidden`}
          style={{ borderRadius: '8px 8px 8px 8px' }}
        >
          {/* Folded corner effect */}
          <div className="absolute top-0 right-0 w-3 h-3 bg-white/20 rounded-bl-full"></div>
          {/* Capital Letter "R" */}
          <span className={`font-bold ${letterSizes[size]} text-white leading-none`}>R</span>
          {/* Underline/Progress bar */}
          <div className="w-8 h-0.5 bg-white rounded-full mt-1"></div>
        </motion.div>
      ) : (
        <div className={`animate-spin rounded-full ${sizes[size]} border-t-2 border-b-2 border-teal-600`}></div>
      )}
      {text && (
        <p className={`${textSizes[size]} text-teal-800 font-medium`}>{text}</p>
      )}
    </div>
  );
}

