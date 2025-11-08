"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Target, Award } from "lucide-react";

interface QuickStatsProps {
  resumes: any[];
}

export function QuickStats({ resumes }: QuickStatsProps) {
  const publishedCount = resumes.filter((r) => r.status === "published").length;
  const completionRate = resumes.length > 0 ? Math.round((publishedCount / resumes.length) * 100) : 0;
  const avgUpdateTime = resumes.length > 0 
    ? Math.round(resumes.reduce((acc, r) => {
        const daysSince = Math.floor((Date.now() - new Date(r.updatedAt).getTime()) / (1000 * 60 * 60 * 24));
        return acc + daysSince;
      }, 0) / resumes.length)
    : 0;

  const stats = [
    {
      icon: Target,
      label: "Completion Rate",
      value: `${completionRate}%`,
      color: "from-green-500 to-emerald-500",
      trend: completionRate > 50 ? "up" : "down",
    },
    {
      icon: Clock,
      label: "Avg. Update",
      value: `${avgUpdateTime}d`,
      color: "from-blue-500 to-cyan-500",
      trend: avgUpdateTime < 7 ? "up" : "down",
    },
    {
      icon: Award,
      label: "Published",
      value: publishedCount,
      color: "from-purple-500 to-pink-500",
      trend: "up",
    },
    {
      icon: TrendingUp,
      label: "Total",
      value: resumes.length,
      color: "from-orange-500 to-red-500",
      trend: "up",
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
            className="glass rounded-xl p-4 relative overflow-hidden group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`text-${stat.color.split('-')[1]}-500`} size={20} />
                {stat.trend === "up" && (
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-green-500"
                  >
                    ↑
                  </motion.div>
                )}
              </div>
              <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

