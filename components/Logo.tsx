"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Logo({ showText = true, size = "md" }: { showText?: boolean; size?: "sm" | "md" | "lg" }) {
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  };

  const taglineSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const letterSizes = {
    sm: "text-4xl",
    md: "text-5xl",
    lg: "text-6xl",
  };

  return (
    <Link href="/" className="flex items-center space-x-3 group">
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center space-x-3"
      >
        {/* Logo Icon - Rounded Rectangle with folded corner, green-to-teal gradient */}
        <div className={`relative ${iconSizes[size]} flex-shrink-0 rounded-lg bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 flex flex-col items-center justify-center shadow-md overflow-hidden`} style={{ borderRadius: '8px 8px 8px 8px' }}>
          {/* Folded corner effect */}
          <div className="absolute top-0 right-0 w-3 h-3 bg-white/20 rounded-bl-full"></div>
          {/* Capital Letter "R" */}
          <span className={`font-bold ${letterSizes[size]} text-white leading-none`}>R</span>
          {/* Underline/Progress bar */}
          <div className="w-8 h-0.5 bg-white rounded-full mt-1"></div>
        </div>
        {showText && (
          <div className="flex flex-col">
            <div className={`font-bold font-heading text-teal-900 ${textSizes[size]}`}>
              ResuMate
            </div>
            {size !== "sm" && (
              <div className={`text-teal-800 font-medium ${taglineSizes[size]}`}>
                Perfecting Every Resume
              </div>
            )}
          </div>
        )}
      </motion.div>
    </Link>
  );
}
