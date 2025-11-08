"use client";

import { HTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "light" | "strong" | "dark";
  hover?: boolean;
  glow?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ 
    variant = "default", 
    hover = false, 
    glow = false,
    className = "", 
    children, 
    ...props 
  }, ref) => {
    const baseStyles = "rounded-2xl transition-all duration-300";
    
    const variants = {
      default: "glass",
      light: "glass-light",
      strong: "glass-strong",
      dark: "glass-dark",
    };

    const hoverStyles = hover ? "glass-hover cursor-pointer" : "";
    const glowStyles = glow ? "shadow-glass-lg" : "";

    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { y: -4, scale: 1.01 } : {}}
        whileTap={hover ? { scale: 0.98 } : {}}
        className={cn(
          baseStyles,
          variants[variant],
          hoverStyles,
          glowStyles,
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = "GlassCard";


