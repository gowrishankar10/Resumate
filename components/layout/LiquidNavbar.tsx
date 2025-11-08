"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, FileText, Sparkles, LogIn, User } from "lucide-react";
import { useSession } from "next-auth/react";
import { Logo } from "@/components/Logo";

export function LiquidNavbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/tailor", label: "Tailor", icon: Sparkles },
    { href: "/templates", label: "Templates", icon: FileText },
    { href: "/about", label: "About", icon: FileText },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Logo showText={true} size="md" />

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`glass-pill text-sm font-medium ${
                      isActive
                        ? "bg-primary/20 text-primary border-primary/30"
                        : "text-gray-700 hover:text-primary"
                    }`}
                  >
                    <span className="icon-wrapper">
                      <Icon size={16} />
                    </span>
                    <span>{item.label}</span>
                  </motion.button>
                </Link>
              );
            })}
          </div>

          {/* Auth Button */}
          <div className="flex items-center space-x-2">
            {session ? (
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-pill text-sm font-medium text-gray-700 hover:text-primary"
                >
                  <span className="icon-wrapper">
                    <User size={16} />
                  </span>
                  <span className="hidden sm:inline">Dashboard</span>
                </motion.button>
              </Link>
            ) : (
              <Link href="/auth/signin">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-button-glow px-6 py-2.5 text-sm font-semibold text-white flex items-center gap-2"
                >
                  <span className="icon-wrapper">
                    <LogIn size={16} />
                  </span>
                  <span>Login</span>
                </motion.button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

