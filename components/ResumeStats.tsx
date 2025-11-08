"use client";

import { motion } from "framer-motion";
import { FileText, CheckCircle, Clock, TrendingUp } from "lucide-react";

interface ResumeStatsProps {
  resumes: any[];
}

export function ResumeStats({ resumes }: ResumeStatsProps) {
  const publishedCount = resumes.filter((r) => r.status === "published").length;
  const draftCount = resumes.filter((r) => r.status === "draft").length;
  const totalTemplates = new Set(resumes.map((r) => r.template)).size;
  const recentResumes = resumes.filter(
    (r) => new Date(r.updatedAt).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
  ).length;

  const stats = [
    {
      icon: FileText,
      label: "Total Resumes",
      value: resumes.length,
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: CheckCircle,
      label: "Published",
      value: publishedCount,
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Clock,
      label: "Drafts",
      value: draftCount,
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: TrendingUp,
      label: "Templates Used",
      value: totalTemplates,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="glass rounded-xl p-6 relative overflow-hidden group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`text-${stat.color.split('-')[1]}-500`} size={24} />
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${stat.color} animate-pulse`} />
              </div>
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

