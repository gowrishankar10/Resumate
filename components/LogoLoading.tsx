"use client";

import { motion } from "framer-motion";

interface LogoLoadingProps {
  size?: "sm" | "md" | "lg" | "xl";
  text?: string;
}

export function LogoLoading({ size = "md", text }: LogoLoadingProps) {
  const sizes = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32",
    xl: "w-40 h-40",
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const letterSizes = {
    sm: "text-3xl",
    md: "text-5xl",
    lg: "text-6xl",
    xl: "text-7xl",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 2, repeat: Infinity, ease: "linear" },
          scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className={`relative ${sizes[size]} flex-shrink-0 rounded-xl bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 flex flex-col items-center justify-center shadow-2xl overflow-hidden`}
        style={{ borderRadius: '12px 12px 12px 12px' }}
      >
        {/* Folded corner effect */}
        <div className="absolute top-0 right-0 w-4 h-4 bg-white/20 rounded-bl-full"></div>
        {/* Capital Letter "R" */}
        <span className={`font-bold ${letterSizes[size]} text-white leading-none`}>R</span>
        {/* Underline/Progress bar */}
        <div className={`${size === "xl" ? "w-16" : size === "lg" ? "w-12" : "w-8"} h-1 bg-white rounded-full mt-2`}></div>
      </motion.div>
      {text && (
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`${textSizes[size]} text-teal-800 font-medium`}
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}

