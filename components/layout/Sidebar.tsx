"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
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

export function Sidebar() {
  const pathname = usePathname();
  const { isPremium } = useAuth();

  return (
    <aside className="w-72 min-h-screen bg-white border-r border-border">
      <div className="h-full flex flex-col p-6">
        {/* Logo Section */}
        <Link href="/dashboard" className="block mb-8">
          <LogoText variant="small" href="" />
        </Link>
        
        {/* Navigation */}
        <nav className="space-y-2 flex-1">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08, type: "spring", stiffness: 100 }}
                  whileHover={{ x: 8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative group flex items-center gap-3 px-4 py-3 rounded-xl smooth-transition ${
                    isActive
                      ? "bg-gradient-to-r from-primary/10 to-green-50 text-primary font-semibold shadow-sm"
                      : "text-secondary hover:text-primary hover:bg-green-50/50"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium text-sm">{item.label}</span>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute right-3 w-1.5 h-6 bg-primary rounded-full"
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
            className="mt-auto card-elevated p-4 bg-gradient-to-br from-primary/5 to-green-50 border border-primary/20"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-green-600 rounded-xl flex items-center justify-center shadow-green">
                <span className="text-lg">✨</span>
              </div>
              <div>
                <span className="text-sm font-bold text-primary block">Premium Active</span>
                <span className="text-xs text-secondary">Unlock all features</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </aside>
  );
}

