"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { LogoText } from "@/components/LogoText";

const navItems = [
  { href: "/dashboard", label: "Home", icon: "🏠" },
  { href: "/dashboard/builder", label: "Resume Builder", icon: "📄" },
  { href: "/dashboard/payment", label: "Payment", icon: "💳" },
];

export function TopNavbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Only add event listener on client side
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Apple-Inspired Minimal Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm" 
            : "bg-white/70 backdrop-blur-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo - Minimal */}
            <Link href="/dashboard" className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <LogoText variant="small" href="" />
              </motion.div>
            </Link>

            {/* Desktop Navigation - Clean, Spacious */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.03, duration: 0.4 }}
                      className="relative"
                    >
                      <motion.div
                        whileHover={{ opacity: 1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className={`px-5 py-2 rounded-lg transition-all duration-300 ${
                          isActive
                            ? "text-text"
                            : "text-secondary hover:text-text"
                        }`}
                      >
                        {/* Subtle Active Indicator */}
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute inset-0 bg-gray-100 rounded-lg"
                            transition={{ 
                              type: "spring", 
                              stiffness: 500, 
                              damping: 35,
                              duration: 0.3
                            }}
                          />
                        )}

                        {/* Hover Background */}
                        {!isActive && (
                          <motion.div
                            className="absolute inset-0 bg-gray-50 rounded-lg opacity-0"
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.2 }}
                          />
                        )}

                        <div className="flex items-center gap-2.5 relative z-10">
                          <span className="text-base font-medium tracking-tight">
                            {item.label}
                          </span>
                        </div>
                      </motion.div>
                    </motion.div>
                  </Link>
                );
              })}
            </div>

            {/* Right Side - Premium & Menu */}
            <div className="flex items-center gap-4">
              {/* Premium Badge - Minimal */}
              {session?.user?.isPremium && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20"
                >
                  <span className="text-xs font-semibold text-primary tracking-tight">
                    Premium
                  </span>
                </motion.div>
              )}

              {/* User Menu */}
              {session?.user && (
                <div className="hidden md:flex items-center gap-2">
                  <span className="text-sm text-text">{session.user.name || session.user.email}</span>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="text-sm text-secondary hover:text-text"
                  >
                    Sign Out
                  </button>
                </div>
              )}

              {/* Mobile Menu Toggle - Clean */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center touch-manipulation"
              >
                <motion.span
                  animate={{ rotate: isOpen ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-lg text-text"
                >
                  {isOpen ? "✕" : "☰"}
                </motion.span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu - Elegant Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              />

              {/* Menu */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-lg"
              >
                <div className="px-4 py-3 space-y-0.5">
                  {navItems.map((item, index) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ 
                            delay: index * 0.04,
                            duration: 0.3,
                            ease: [0.25, 0.1, 0.25, 1]
                          }}
                          whileTap={{ scale: 0.98 }}
                          className={`px-4 py-3.5 rounded-xl transition-all duration-200 touch-manipulation ${
                            isActive
                              ? "bg-gray-100 text-text"
                              : "text-secondary active:bg-gray-50"
                          }`}
                        >
                          <span className="font-medium text-base tracking-tight">
                            {item.label}
                          </span>
                        </motion.div>
                      </Link>
                    );
                  })}

                  {/* Mobile Premium Badge */}
                  {session?.user?.isPremium && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                      className="mt-3 px-4 py-3 bg-primary/10 rounded-xl border border-primary/20"
                    >
                      <span className="text-sm font-semibold text-primary tracking-tight">
                        Premium Active
                      </span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer */}
      <div className="h-14 md:h-16" />
    </>
  );
}
