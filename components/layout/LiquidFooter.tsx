"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Logo } from "@/components/Logo";

export function LiquidFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-20 py-8 border-t border-white/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <Logo showText={true} size="md" />
          
          {/* Copyright and Credits */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Sparkles size={16} className="text-primary" />
              <span>
                Generated using <span className="font-semibold text-teal-700">ResuMate</span> Resume Builder
              </span>
            </div>
            <div className="text-gray-500">
              © {currentYear} ResuMate. All rights reserved.
            </div>
            <div className="text-gray-500">
              Made with <span className="text-primary">💎</span> by <span className="font-semibold text-teal-700">Gowrish</span>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

