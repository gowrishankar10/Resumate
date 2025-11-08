"use client";

import { motion } from "framer-motion";
import { LiquidNavbar } from "@/components/layout/LiquidNavbar";
import { LiquidFooter } from "@/components/layout/LiquidFooter";
import { Target, Zap, Shield } from "lucide-react";

export default function AboutPage() {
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 glass-heading">
              About ResuMate
            </h1>
            <p className="text-lg text-gray-600 glass-text">
              Perfecting Every Resume
            </p>
            <p className="text-sm text-primary font-medium mt-2">
              Made by Gowrish
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel mb-8"
          >
            <h2 className="text-2xl font-bold font-heading mb-4 glass-heading">
              Our Mission
            </h2>
            <p className="text-gray-700 glass-text leading-relaxed">
              ResuMate was built to help job seekers create ATS-optimized
              resumes that actually get noticed. We use advanced AI to analyze
              job descriptions and tailor your resume to match exactly what
              employers are looking for.
            </p>
            <p className="text-gray-600 glass-text mt-4 leading-relaxed">
              Created by <span className="font-semibold text-primary">Gowrish</span>, ResuMate is designed to make resume building effortless and effective, helping you land your dream job faster.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Target,
                title: "Precision",
                desc: "Match keywords and requirements with precision",
              },
              {
                icon: Zap,
                title: "Speed",
                desc: "Get tailored resumes in seconds, not hours",
              },
              {
                icon: Shield,
                title: "Privacy",
                desc: "Your data is secure and never shared",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="glass-panel glass-hover text-center"
                >
                  <Icon className="mx-auto mb-4 text-primary" size={40} />
                  <h3 className="text-xl font-semibold mb-2 font-heading glass-heading">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 glass-text">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-panel"
          >
            <h2 className="text-2xl font-bold font-heading mb-4 glass-heading">
              How It Works
            </h2>
            <ol className="space-y-4 text-gray-700 glass-text">
              <li className="flex items-start space-x-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center">
                  1
                </span>
                <span>Paste the job description you&apos;re applying for</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center">
                  2
                </span>
                <span>Our AI analyzes keywords, skills, and requirements</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center">
                  3
                </span>
                <span>Get a tailored resume with optimized content</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center">
                  4
                </span>
                <span>Review your ATS score and matched keywords</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center">
                  5
                </span>
                <span>Download or copy your optimized resume</span>
              </li>
            </ol>
          </motion.div>
        </div>
      </main>

      <LiquidFooter />
    </div>
  );
}

