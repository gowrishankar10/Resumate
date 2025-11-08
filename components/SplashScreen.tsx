"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Set a timeout to show fallback if image doesn't load within 1 second
    const imageTimeout = setTimeout(() => {
      if (!imageLoaded) {
        setImageError(true);
      }
    }, 1000);

    // Total animation duration: 2.5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for fade out animation to complete before calling onComplete
      setTimeout(() => {
        onComplete();
      }, 500);
    }, 2500);

    return () => {
      clearTimeout(timer);
      clearTimeout(imageTimeout);
    };
  }, [onComplete, imageLoaded]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] bg-gradient-to-br from-white via-gray-50 to-white flex items-center justify-center"
        >
          {/* Animated Background Blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />
          </div>

          {/* Logo Container */}
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -180 }}
            animate={{ 
              scale: [0, 1.2, 1], 
              opacity: [0, 1, 1],
              rotate: [180, 0, 0]
            }}
            transition={{ 
              duration: 1.5,
              times: [0, 0.7, 1],
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Logo Image or Fallback */}
            <div className="relative">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex items-center gap-6 md:gap-8"
              >
                {/* Try to load logo image - Only show if image loads successfully */}
                {!imageError && imageLoaded && (
                  <img 
                    src="/logo.png" 
                    alt="ResuMate Logo"
                    className="h-32 md:h-40 w-auto object-contain"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => {
                      setImageError(true);
                      setImageLoaded(false);
                    }}
                  />
                )}
                
                {/* Fallback Logo - Icon + Text Layout - Show if image fails or not loaded yet */}
                {(imageError || !imageLoaded) && (
                  <div className="flex items-center gap-6 md:gap-8">
                    {/* Icon: Rounded Rectangle with folded corner, green-to-teal gradient */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-xl bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 flex flex-col items-center justify-center shadow-2xl overflow-hidden"
                      style={{ borderRadius: '12px 12px 12px 12px' }}
                    >
                      {/* Folded corner effect */}
                      <div className="absolute top-0 right-0 w-4 h-4 bg-white/20 rounded-bl-full"></div>
                      {/* Capital Letter "R" */}
                      <span className="text-6xl md:text-7xl font-bold text-white leading-none">R</span>
                      {/* Underline/Progress bar */}
                      <div className="w-12 md:w-16 h-1 bg-white rounded-full mt-2"></div>
                    </motion.div>
                    
                    {/* Text: Brand Name + Tagline */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className="flex flex-col"
                    >
                      {/* Brand Name - Dark Teal/Green */}
                      <h1 className="text-4xl md:text-6xl font-bold text-teal-900 mb-2 font-heading">
                        ResuMate
                      </h1>
                      {/* Tagline - Dark Teal/Green */}
                      <p className="text-base md:text-lg text-teal-800 font-medium">
                        Perfecting Every Resume
                      </p>
                    </motion.div>
                  </div>
                )}
                
                {/* Hidden image to check if it exists */}
                {!imageError && !imageLoaded && (
                  <img 
                    src="/logo.png" 
                    alt=""
                    className="hidden"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => {
                      setImageError(true);
                    }}
                  />
                )}
              </motion.div>

              {/* Pulsing Glow Effect */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
                style={{ width: '150%', height: '150%' }}
              />
            </div>

            {/* Loading Indicator */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "200px" }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-8 h-1 bg-gray-200 rounded-full overflow-hidden"
            >
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ delay: 1.2, duration: 1.3, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-primary via-blue-600 to-purple-600 rounded-full"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

