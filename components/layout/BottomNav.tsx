"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";

const navItems = [
  { href: "/dashboard", label: "Home", icon: "🏠" },
  { href: "/dashboard/builder", label: "Builder", icon: "📄" },
  { href: "/dashboard/payment", label: "Payment", icon: "💳" },
];

export function BottomNav() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed bottom-4 md:bottom-6 left-1/2 transform -translate-x-1/2 z-40 w-[calc(100%-2rem)] md:w-[calc(100%-3rem)] max-w-2xl"
    >
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl md:rounded-3xl shadow-2xl border border-border/50 p-1.5 md:p-2 flex items-center justify-around touch-manipulation">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.85, y: 0 }}
                className={`relative flex flex-col items-center gap-0.5 md:gap-1 px-2 md:px-4 py-2 md:py-3 rounded-xl md:rounded-2xl transition-all ${
                  isActive
                    ? "text-primary"
                    : "text-secondary active:text-primary active:bg-green-50/50"
                }`}
              >
                {/* Active Background */}
                {isActive && (
                  <motion.div
                    layoutId="bottomNavActive"
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 to-green-50 rounded-2xl"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}

                {/* Icon */}
                <motion.span
                  className="relative z-10 text-xl md:text-2xl"
                  animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.icon}
                </motion.span>

                {/* Label */}
                <span className="relative z-10 text-[10px] md:text-xs font-semibold hidden sm:block">
                  {item.label}
                </span>

                        {/* Premium Badge */}
                        {session?.user?.isPremium && item.href === "/dashboard/payment" && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-primary to-green-600 rounded-full border-2 border-white shadow-sm"
                          />
                        )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}

