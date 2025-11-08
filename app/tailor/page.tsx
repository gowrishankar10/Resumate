"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LiquidNavbar } from "@/components/layout/LiquidNavbar";
import { LiquidFooter } from "@/components/layout/LiquidFooter";
import { Button } from "@/components/ui/Button";
import { Sparkles, Zap, Target, TrendingUp, FileText, ArrowRight } from "lucide-react";

export default function TailorPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen liquid-glass-bg relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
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
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
        />
      </div>

      {/* Mouse Follow Glow Effect */}
      <motion.div
        className="absolute w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 20,
        }}
      />

      <LiquidNavbar />

      <main className="relative z-10 pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            style={{ y, opacity }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ 
                delay: 0.2,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary via-blue-500 to-purple-600 text-white px-8 py-4 rounded-full mb-8 shadow-2xl relative overflow-hidden"
            >
              <motion.div
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 bg-gradient-to-r from-primary via-blue-500 to-purple-600 bg-[length:200%_100%]"
              />
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="relative z-10"
              >
                <Sparkles className="text-white" size={24} />
              </motion.div>
              <span className="text-lg font-bold relative z-10">
                AI-Powered Resume Tailoring
              </span>
            </motion.div>

            {/* Main Heading with Gradient Animation */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-7xl font-bold font-heading mb-6 relative"
            >
              <span className="bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent animate-gradient">
                JD → Resume Tailor
              </span>
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block ml-2"
              >
                →
              </motion.span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed font-medium"
            >
              Transform your resume to match any job description. Get{" "}
              <span className="text-primary font-semibold">AI-powered optimization</span>{" "}
              with instant analysis and{" "}
              <span className="text-primary font-semibold">ATS score calculation</span>.
            </motion.p>

            {/* Feature Preview Cards with Icons */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  icon: Target,
                  title: "JD Matching",
                  desc: "Automatically match keywords from job descriptions",
                  color: "from-cyan-500 to-blue-600",
                },
                {
                  icon: TrendingUp,
                  title: "ATS Score",
                  desc: "Real-time ATS compatibility score with visual feedback",
                  color: "from-purple-500 to-pink-600",
                },
                {
                  icon: Zap,
                  title: "Instant Results",
                  desc: "Get tailored resumes in seconds, not hours",
                  color: "from-yellow-500 to-orange-600",
                },
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      delay: 0.4 + index * 0.15,
                      type: "spring",
                      stiffness: 100
                    }}
                    whileHover={{ 
                      y: -12, 
                      scale: 1.05,
                      rotate: [0, -2, 2, 0],
                    }}
                    className="glass-panel glass-hover relative overflow-hidden group cursor-pointer"
                  >
                    {/* Animated Gradient Background */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                      animate={{
                        backgroundPosition: ["0% 0%", "100% 100%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                    />
                    
                    <div className="relative z-10">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 mx-auto shadow-lg`}
                      >
                        <Icon className="text-white" size={28} />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-2 font-heading text-gray-900">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Info Card with Animated Checkmarks */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: 0.7,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-panel max-w-3xl mx-auto relative overflow-hidden"
            >
              {/* Animated Background Gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/5 via-blue-500/5 to-purple-500/5"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ backgroundSize: "200% 100%" }}
              />
              
              <div className="relative z-10 flex items-start space-x-6 p-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex-shrink-0"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg">
                    <Sparkles className="text-white" size={28} />
                  </div>
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-4 font-heading text-gray-900">
                    Powerful Features
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Paste any job description and get instant analysis",
                      "AI-powered keyword matching and optimization",
                      "Real-time ATS score calculation",
                      "Highlighted matched keywords and missing skills",
                      "Download or copy your optimized resume",
                    ].map((feature, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        className="flex items-start group"
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ 
                            delay: 0.9 + index * 0.1,
                            type: "spring",
                            stiffness: 200
                          }}
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          className="mr-3 mt-1 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center flex-shrink-0 shadow-md"
                        >
                          <span className="text-white text-xs font-bold">✓</span>
                        </motion.span>
                        <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* CTA with Advanced Animations */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: 1.2,
                type: "spring",
                stiffness: 100
              }}
              className="mt-16"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass-panel p-10 text-center relative overflow-hidden"
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 via-blue-500/10 to-purple-500/10"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ backgroundSize: "200% 100%" }}
                />
                
                <div className="relative z-10">
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                    className="text-xl text-gray-800 mb-8 font-semibold"
                  >
                    Ready to optimize your resume?{" "}
                    <span className="text-primary">Start building now!</span>
                  </motion.p>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
                  >
                    <Link href="/dashboard/builder" className="w-full sm:w-auto inline-block">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.4 }}
                        className="relative group"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 rounded-xl"
                          animate={{
                            x: ["-100%", "100%"],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 1,
                          }}
                        />
                        <Button 
                          variant="primary" 
                          size="lg" 
                          className="group w-full sm:w-auto relative z-10 whitespace-nowrap flex-nowrap"
                        >
                          <Zap size={22} className="flex-shrink-0" />
                          <span className="whitespace-nowrap">Create Resume Now</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform flex-shrink-0" />
                        </Button>
                      </motion.div>
                    </Link>
                    
                    <Link href="/templates" className="w-full sm:w-auto inline-block">
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.5 }}
                      >
                        <Button 
                          variant="outline" 
                          size="lg" 
                          className="w-full sm:w-auto bg-white/90 backdrop-blur-xl hover:bg-white whitespace-nowrap flex-nowrap"
                        >
                          <FileText size={20} className="flex-shrink-0" />
                          <span className="whitespace-nowrap">Browse Templates</span>
                        </Button>
                      </motion.div>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <LiquidFooter />
    </div>
  );
}

