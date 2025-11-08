"use client";

import { motion } from "framer-motion";
import { FileText, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  icon?: any;
}

export function EmptyState({ title, description, actionLabel, actionHref, icon: Icon = FileText }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-16 px-6"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mb-6"
      >
        <Icon className="text-primary" size={48} />
      </motion.div>
      <h3 className="text-2xl font-bold mb-2 font-heading">{title}</h3>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">{description}</p>
      <Link href={actionHref}>
        <motion.button
          whileHover={{ scale: 1.05, x: 5 }}
          whileTap={{ scale: 0.95 }}
          className="glass-button-glow px-8 py-4 rounded-full text-white font-semibold flex items-center gap-2 mx-auto whitespace-nowrap"
        >
          <span className="whitespace-nowrap">{actionLabel}</span>
          <ArrowRight size={20} className="flex-shrink-0" />
        </motion.button>
      </Link>
    </motion.div>
  );
}

