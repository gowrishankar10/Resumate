"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { LoadingSpinner } from "@/components/LoadingSpinner";

interface AutoSaveIndicatorProps {
  status: "idle" | "saving" | "saved" | "error";
  lastSaved?: Date;
}

export function AutoSaveIndicator({ status, lastSaved }: AutoSaveIndicatorProps) {
  const getStatusInfo = () => {
    switch (status) {
      case "saving":
        return {
          icon: Loader2,
          text: "Saving...",
          color: "text-blue-500",
          bg: "bg-blue-50",
        };
      case "saved":
        return {
          icon: CheckCircle2,
          text: lastSaved ? `Saved ${formatTime(lastSaved)}` : "Saved",
          color: "text-green-500",
          bg: "bg-green-50",
        };
      case "error":
        return {
          icon: AlertCircle,
          text: "Save failed",
          color: "text-red-500",
          bg: "bg-red-50",
        };
      default:
        return null;
    }
  };

  const statusInfo = getStatusInfo();

  if (!statusInfo) return null;

  const Icon = statusInfo.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className={`fixed top-20 right-4 z-50 ${statusInfo.bg} ${statusInfo.color} px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 glass-float`}
      >
        {status === "saving" ? (
          <LoadingSpinner size="sm" showLogo={true} />
        ) : (
          <Icon size={16} />
        )}
        <span className="text-sm font-medium">{statusInfo.text}</span>
      </motion.div>
    </AnimatePresence>
  );
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);

  if (seconds < 10) return "just now";
  if (seconds < 60) return `${seconds}s ago`;
  if (minutes < 60) return `${minutes}m ago`;
  return date.toLocaleTimeString();
}

