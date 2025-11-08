"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Sparkles, CheckCircle2, Download, Zap } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Choose Template",
    description: "Select from 8 professional templates",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Sparkles,
    title: "Fill Details",
    description: "Add your experience, skills, and education",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: CheckCircle2,
    title: "Customize",
    description: "Tailor colors and sections to your style",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Download,
    title: "Download",
    description: "Export as PDF and get hired faster",
    color: "from-green-500 to-emerald-500",
  },
];

export function ResumeBuildingShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 glass-heading">
            Build Your Perfect Resume in{" "}
            <span className="gradient-text">4 Simple Steps</span>
          </h2>
          <p className="text-xl text-gray-600 glass-text max-w-2xl mx-auto">
            Our intuitive builder guides you through creating a professional resume
            that stands out to employers
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-20 -translate-y-1/2" />

          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const delay = index * 0.2;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.8 }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 50, scale: 0.8 }
                  }
                  transition={{
                    duration: 0.6,
                    delay,
                    type: "spring",
                    stiffness: 100,
                  }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="relative z-10"
                >
                  <div className="glass-panel glass-hover text-center p-6 relative overflow-hidden group">
                    {/* Animated Background Gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                      animate={
                        isInView
                          ? {
                              scale: [1, 1.2, 1],
                              opacity: [0, 0.1, 0],
                            }
                          : {}
                      }
                      transition={{
                        duration: 3,
                        delay: delay + 0.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                    />

                    {/* Step Number */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {index + 1}
                      </span>
                    </div>

                    {/* Icon */}
                    <motion.div
                      className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                      animate={
                        isInView
                          ? {
                              rotate: [0, 5, -5, 0],
                              scale: [1, 1.1, 1],
                            }
                          : {}
                      }
                      transition={{
                        duration: 2,
                        delay: delay + 0.3,
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                    >
                      <Icon className="text-white" size={40} />
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-xl font-bold font-heading mb-2 glass-heading">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 glass-text text-sm">
                      {step.description}
                    </p>

                    {/* Progress Indicator */}
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-8 bg-white rounded-full border-2 border-primary flex items-center justify-center z-20">
                        <Zap className="text-primary" size={16} />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Animated Resume Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 glass-panel p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 opacity-50" />
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold font-heading mb-6 text-center glass-heading">
              See Your Resume Come to Life
            </h3>
            
            {/* Animated Resume Preview Card */}
            <motion.div
              className="bg-white rounded-xl shadow-2xl p-6 max-w-2xl mx-auto"
              animate={
                isInView
                  ? {
                      boxShadow: [
                        "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                        "0 25px 50px -12px rgba(0, 196, 154, 0.25)",
                        "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                      ],
                    }
                  : {}
              }
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              {/* Resume Header Animation */}
              <motion.div
                className="border-b-2 border-primary pb-4 mb-4"
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 1, delay: 1 }}
              >
                <motion.h4
                  className="text-2xl font-bold text-primary mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  Gowrish
                </motion.h4>
                <motion.p
                  className="text-gray-600"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 }}
                >
                  Software Engineer • gowrish@email.com
                </motion.p>
              </motion.div>

              {/* Resume Sections Animation */}
              {["Experience", "Education", "Skills"].map((section, idx) => (
                <motion.div
                  key={section}
                  className="mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 1.6 + idx * 0.2 }}
                >
                  <h5 className="font-semibold text-primary mb-2">{section}</h5>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "100%" } : { width: 0 }}
                      transition={{ duration: 0.8, delay: 1.8 + idx * 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

