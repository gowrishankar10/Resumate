"use client";

import Link from "next/link";

interface LogoTextProps {
  variant?: "default" | "small" | "large";
  showTagline?: boolean;
  className?: string;
  href?: string;
}

export function LogoText({ 
  variant = "default", 
  showTagline = false, 
  className = "",
  href = "/"
}: LogoTextProps) {
  const iconSizes = {
    small: "w-8 h-8",
    default: "w-12 h-12",
    large: "w-16 h-16",
  };

  const textSizes = {
    small: "text-lg",
    default: "text-2xl",
    large: "text-4xl",
  };

  const letterSizes = {
    small: "text-2xl",
    default: "text-4xl",
    large: "text-5xl",
  };

  const Content = (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Icon - Rounded Rectangle with folded corner, green-to-teal gradient */}
      <div className={`${iconSizes[variant]} relative flex-shrink-0 rounded-lg bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 flex flex-col items-center justify-center shadow-md overflow-hidden`} style={{ borderRadius: '8px 8px 8px 8px' }}>
        {/* Folded corner effect */}
        <div className="absolute top-0 right-0 w-3 h-3 bg-white/20 rounded-bl-full"></div>
        <span className={`font-bold ${letterSizes[variant]} text-white leading-none`}>R</span>
        {/* Underline/Progress bar */}
        <div className="w-8 h-0.5 bg-white rounded-full mt-1"></div>
      </div>
      
      {/* Text */}
      <div>
        <h1 className={`${textSizes[variant]} font-bold text-teal-900 font-heading`}>
          ResuMate
        </h1>
        {showTagline && (
          <p className="text-xs md:text-sm text-teal-800 mt-0.5 hidden md:block font-medium">
            Perfecting Every Resume
          </p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {Content}
      </Link>
    );
  }

  return Content;
}
