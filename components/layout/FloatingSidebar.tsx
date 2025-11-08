"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/app/providers";
import { LogoText } from "@/components/LogoText";

const navItems = [
  { href: "/dashboard", label: "Home", icon: "🏠" },
  { href: "/dashboard/resume", label: "Resume Builder", icon: "📄" },
  { href: "/dashboard/interview", label: "Interview Prep", icon: "💼" },
  // Payment features removed
  // { href: "/dashboard/subscription", label: "Subscription", icon: "💳" },
  { href: "/dashboard/profile", label: "Profile", icon: "👤" },
];

export function FloatingSidebar() {
  const pathname = usePathname();
  const { isPremium } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      // Auto-close on mobile when opening
      if (window.innerWidth < 768 && isOpen) {
        setIsOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [isOpen]);

  return (
    <>
      {/* Floating Toggle Button - Always visible */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: isMobile ? 1 : 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 md:left-6 top-4 md:top-6 z-50 w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary to-green-600 text-white rounded-2xl shadow-green-lg flex items-center justify-center hover:shadow-green-lg hover:shadow-2xl transition-all touch-manipulation"
      >
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="text-xl md:text-2xl"
        >
          {isOpen ? "✕" : "☰"}
        </motion.span>
      </motion.button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Floating Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ 
              x: isMobile ? -320 : -320, 
              opacity: 0 
            }}
            animate={{ 
              x: 0, 
              opacity: 1 
            }}
            exit={{ 
              x: isMobile ? -320 : -320, 
              opacity: 0 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`fixed ${
              isMobile 
                ? "left-0 top-0 h-full w-80 z-50" 
                : "left-6 top-24 w-72 h-[calc(100vh-7rem)] z-40"
            }`}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className={`h-full bg-white/95 backdrop-blur-xl ${
                isMobile ? "rounded-r-3xl rounded-l-none" : "rounded-3xl"
              } shadow-2xl border border-border/50 overflow-hidden flex flex-col`}
            >
              {/* Logo Section with Gradient Accent */}
              <div className="relative p-4 md:p-6 bg-gradient-to-br from-primary/5 via-green-50 to-white border-b border-border/30">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-50"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <LogoText variant="small" href="" />
                  {/* Mobile close button */}
                  {isMobile && (
                    <button
                      onClick={() => setIsOpen(false)}
                      className="md:hidden w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Navigation Items */}
              <nav className="flex-1 p-4 overflow-y-auto space-y-2">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + index * 0.05 }}
                        whileHover={{ scale: isMobile ? 1 : 1.02, x: isMobile ? 0 : 4 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative group flex items-center gap-3 px-4 py-3.5 md:py-3 rounded-xl md:rounded-2xl transition-all touch-manipulation ${
                          isActive
                            ? "bg-gradient-to-r from-primary/10 to-green-50 text-primary shadow-sm border border-primary/20"
                            : "text-secondary hover:text-primary active:bg-green-50/50"
                        }`}
                      >
                        {/* Animated background on active */}
                        {isActive && (
                          <motion.div
                            layoutId="activeBackground"
                            className="absolute inset-0 bg-gradient-to-r from-primary/10 to-green-50 rounded-2xl"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        )}

                        {/* Icon */}
                        <motion.span
                          className={`relative z-10 text-xl ${
                            isActive ? "scale-110" : ""
                          }`}
                          animate={{ scale: isActive ? 1.1 : 1 }}
                        >
                          {item.icon}
                        </motion.span>

                        {/* Label */}
                        <span className="relative z-10 font-semibold text-sm">
                          {item.label}
                        </span>

                        {/* Active Indicator Dot */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-auto relative z-10 w-2 h-2 bg-primary rounded-full shadow-sm"
                          />
                        )}

                        {/* Hover Gradient Line */}
                        {!isActive && (
                          <motion.div
                            className="absolute right-0 w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity"
                            initial={false}
                          />
                        )}
                      </motion.div>
                    </Link>
                  );
                })}
              </nav>

              {/* Premium Badge */}
              {isPremium && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="m-4 p-4 bg-gradient-to-br from-primary/10 via-green-50 to-white rounded-2xl border border-primary/20 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      className="w-10 h-10 bg-gradient-to-br from-primary to-green-600 rounded-xl flex items-center justify-center shadow-green"
                    >
                      <span className="text-lg">✨</span>
                    </motion.div>
                    <div className="flex-1">
                      <span className="text-sm font-bold text-primary block">
                        Premium Active
                      </span>
                      <span className="text-xs text-secondary">All features unlocked</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

