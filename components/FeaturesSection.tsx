"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Zap, Shield, Sparkles, BarChart3, Download, Palette, FileCheck } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "ATS-Optimized",
    description: "Every resume is designed to pass Applicant Tracking Systems and reach human recruiters",
    gradient: "from-blue-500 to-cyan-500",
    delay: 0,
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Create a professional resume in minutes, not hours. Our intuitive builder makes it effortless",
    gradient: "from-yellow-500 to-orange-500",
    delay: 0.1,
  },
  {
    icon: Palette,
    title: "8 Premium Templates",
    description: "Choose from professionally designed templates that suit your industry and style",
    gradient: "from-purple-500 to-pink-500",
    delay: 0.2,
  },
  {
    icon: Download,
    title: "Instant PDF Export",
    description: "Download your resume as a high-quality PDF ready to send to employers",
    gradient: "from-green-500 to-emerald-500",
    delay: 0.3,
  },
  {
    icon: BarChart3,
    title: "Real-Time Preview",
    description: "See exactly how your resume looks as you build it with our live preview feature",
    gradient: "from-indigo-500 to-blue-500",
    delay: 0.4,
  },
  {
    icon: Shield,
    title: "100% Free Forever",
    description: "No hidden fees, no subscriptions. All features are completely free for everyone",
    gradient: "from-teal-500 to-cyan-500",
    delay: 0.5,
  },
  {
    icon: FileCheck,
    title: "Step-by-Step Builder",
    description: "Guided form wizard helps you fill in all the details without missing anything",
    gradient: "from-rose-500 to-pink-500",
    delay: 0.6,
  },
  {
    icon: Sparkles,
    title: "Smart Suggestions",
    description: "Get intelligent recommendations to improve your resume and make it stand out",
    gradient: "from-violet-500 to-purple-500",
    delay: 0.7,
  },
];

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-24 relative bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
              Powerful Features
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Land Your Dream Job
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional tools designed to help you create resumes that get noticed by employers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }}
                transition={{
                  duration: 0.5,
                  delay: feature.delay,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <div className="bg-white rounded-2xl p-8 border border-gray-200/50 shadow-lg hover:shadow-2xl transition-all duration-300 h-full relative overflow-hidden">
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="text-white" size={32} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold font-heading mb-3 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative Element */}
                  <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-tl-full transition-opacity duration-300`} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

