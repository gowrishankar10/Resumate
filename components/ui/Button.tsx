"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "secondary";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, loading = false, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative focus:outline-none focus:ring-2 focus:ring-offset-2 whitespace-nowrap flex-nowrap";
    
    const variants = {
      primary: "bg-gradient-to-r from-primary to-blue-600 text-white hover:from-primary/90 hover:to-blue-600/90 focus:ring-primary shadow-lg hover:shadow-xl active:scale-[0.97] border-0",
      outline: "bg-white text-primary border-2 border-primary hover:bg-primary/5 focus:ring-primary active:scale-[0.97] shadow-sm hover:shadow-md",
      ghost: "bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-300 active:scale-[0.97] border-0",
      secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-300 active:scale-[0.97] border-0",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm rounded-md gap-1.5",
      md: "px-6 py-3 text-base rounded-lg gap-2",
      lg: "px-8 py-4 text-lg rounded-xl gap-2.5 min-w-[200px]",
    };

    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: isDisabled ? 1 : 0.98 }}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={isDisabled}
        aria-busy={loading}
        style={{ flexWrap: 'nowrap' }}
        {...props}
      >
        {loading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="mr-2 flex-shrink-0"
          >
            <div className="w-4 h-4 rounded bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 flex items-center justify-center overflow-hidden" style={{ borderRadius: '4px' }}>
              <span className="text-white text-xs font-bold leading-none">R</span>
            </div>
          </motion.div>
        )}
        {loading ? <span className="opacity-70">{children}</span> : children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

