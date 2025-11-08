"use client";

import { HTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "glass";
  hover?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", hover = false, className = "", children, ...props }, ref) => {
    const baseStyles = "rounded-2xl transition-all duration-300";
    
    const variants = {
      default: "bg-white border border-border",
      elevated: "card-elevated",
      glass: "glass",
    };

    const hoverStyles = hover ? "hover:shadow-green-lg hover:-translate-y-1 cursor-pointer" : "";

    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { y: -4 } : {}}
        className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

