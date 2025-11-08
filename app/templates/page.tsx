"use client";

import { motion } from "framer-motion";
import { LiquidNavbar } from "@/components/layout/LiquidNavbar";
import { LiquidFooter } from "@/components/layout/LiquidFooter";
import { Check, Sparkles } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

const templates = [
  {
    id: "classic",
    name: "Classic",
    description: "Single-column, ATS-friendly",
    preview: "📄",
    free: true,
  },
  {
    id: "modern",
    name: "Modern",
    description: "Two-column with accent",
    preview: "✨",
    free: true,
  },
  {
    id: "professional",
    name: "Professional",
    description: "Professional business format",
    preview: "💼",
    free: true,
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean and simple design, perfect for all industries",
    preview: "🎨",
    free: true,
  },
  {
    id: "corporate",
    name: "Corporate",
    description: "Traditional business layout trusted by HR",
    preview: "🏢",
    free: true,
  },
  {
    id: "tech",
    name: "Tech",
    description: "Modern design optimized for tech and engineering roles",
    preview: "💻",
    free: true,
  },
  {
    id: "creative",
    name: "Creative",
    description: "Balanced design for creative and marketing professionals",
    preview: "🎭",
    free: true,
  },
  {
    id: "executive",
    name: "Executive",
    description: "Elite template with sophisticated typography. Maximum impact for C-level and executive positions",
    preview: "👔",
    free: true,
  },
];

export default function TemplatesPage() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen liquid-glass-bg relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
        />
      </div>

      <LiquidNavbar />

      <main className="relative z-10 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 glass-heading">
              HR-Approved Resume Templates
            </h1>
            <p className="text-lg text-gray-600 glass-text mb-4">
              Professional templates designed to pass ATS systems and impress recruiters
            </p>
            <p className="text-sm text-primary font-semibold glass-text">
              All {templates.length} Templates Available - 100% Free
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {templates.map((template, index) => {
              // All templates are free now
              const isLocked = false;
              
              return (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="glass-panel glass-hover relative overflow-hidden"
                >

                  {/* Free Badge - All templates are free */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="glass-float px-3 py-1 rounded-full text-xs font-semibold text-primary flex items-center space-x-1">
                      <Check size={12} />
                      <span>Free</span>
                    </span>
                  </div>

                  {/* Template Preview */}
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{template.preview}</div>
                    <h3 className="text-2xl font-bold font-heading mb-2 glass-heading">
                      {template.name}
                    </h3>
                    <p className="text-sm text-gray-600 glass-text">
                      {template.description}
                    </p>
                  </div>

                  {/* Template Preview Card */}
                  <div className="bg-white/30 backdrop-blur-sm rounded-xl p-6 border border-white/40 mb-6 min-h-[200px] flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mx-auto mb-4 shadow-lg"></div>
                      <p className="text-xs text-gray-500">Template Preview</p>
                    </div>
                  </div>

                  {/* Action Button - All templates are free */}
                  <Link href={`/dashboard/builder?template=${template.id}`}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="glass-float w-full px-6 py-3 rounded-xl text-gray-700 font-semibold flex items-center justify-center space-x-2 whitespace-nowrap"
                    >
                      <Sparkles size={18} className="flex-shrink-0" />
                      <span className="whitespace-nowrap">Use Template</span>
                    </motion.button>
                  </Link>
                </motion.div>
              );
            })}
          </div>

        </div>
      </main>

      <LiquidFooter />
    </div>
  );
}

