"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { LogoText } from "@/components/LogoText";
import { motion } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith("/auth");

  if (isAuthPage) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <LogoText variant="small" href="/" />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/dashboard"
              className="text-secondary hover:text-primary smooth-transition font-medium"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/resume"
              className="text-secondary hover:text-primary smooth-transition font-medium"
            >
              Resume Builder
            </Link>
            <Link
              href="/dashboard/interview"
              className="text-secondary hover:text-primary smooth-transition font-medium"
            >
              Interview Prep
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            {pathname === "/" && (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

