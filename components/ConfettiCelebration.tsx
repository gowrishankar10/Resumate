"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function ConfettiCelebration({ show, onComplete }: { show: boolean; onComplete: () => void }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; delay: number; color: string }>>([]);

  useEffect(() => {
    if (show) {
      const colors = ["#00C49A", "#4AE3B5", "#06b6d4", "#8b5cf6", "#f59e0b", "#ef4444"];
      const newParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setParticles(newParticles);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  }, [show, onComplete]);

  if (!show) return null;

  // Use a safe value for window height (fallback to 100vh if window is not available)
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 800;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ y: -10, x: particle.x + "%", opacity: 1, rotate: 0 }}
          animate={{
            y: viewportHeight + 100,
            rotate: 360,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: particle.delay,
            ease: "easeOut",
          }}
          className="absolute w-3 h-3 rounded-full"
          style={{ backgroundColor: particle.color }}
        />
      ))}
    </div>
  );
}

