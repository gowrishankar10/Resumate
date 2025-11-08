"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/app/providers";
import { resumeAPI, authAPI } from "@/lib/api";
import { Resume } from "@/lib/types";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export function DashboardContent() {
  const { user, isPremium, setUser } = useAuth();
  const searchParams = useSearchParams();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Handle Stripe redirect
    if (searchParams.get("success") === "true") {
      toast.success("Payment successful! Your subscription is now active.");
      // Refresh user data
      authAPI.getMe().then((res) => {
        setUser(res.data.user);
      });
    } else if (searchParams.get("canceled") === "true") {
      toast.info("Payment was canceled");
    }

    resumeAPI
      .getAll()
      .then((res) => {
        setResumes(res.data.resumes);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [searchParams, setUser]);

  return (
    <div className="max-w-7xl">
      {/* Header - Minimal */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-semibold mb-2 text-text tracking-tight">
          Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}
        </h1>
        <p className="text-lg text-secondary font-normal">Manage your resumes and prepare for interviews</p>
      </motion.div>

      {/* Stats - Clean Cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary font-medium mb-1">Resumes</p>
              <p className="text-3xl font-semibold text-text">{resumes.length}</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <span className="text-xl">📄</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary font-medium mb-1">Status</p>
              <p className={`text-3xl font-semibold ${isPremium ? "text-primary" : "text-text"}`}>
                {isPremium ? "Premium" : "Free"}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              isPremium ? "bg-primary/10" : "bg-gray-100"
            }`}>
              <span className="text-xl">{isPremium ? "✨" : "🔒"}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary font-medium mb-1">Interview Prep</p>
              <p className="text-3xl font-semibold text-text">Ready</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <span className="text-xl">💼</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Resumes Section */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200/50 shadow-sm mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-text mb-1 tracking-tight">My Resumes</h2>
            <p className="text-sm text-secondary">Create and manage your professional resumes</p>
          </div>
          <Link href="/dashboard/resume">
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button className="font-medium">
                Create New
              </Button>
            </motion.div>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-2 border-gray-300 border-t-text"></div>
            <p className="mt-4 text-sm text-secondary">Loading resumes...</p>
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📄</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-text">No resumes yet</h3>
            <p className="text-sm text-secondary mb-8 max-w-md mx-auto">
              Create your first professional resume and start your journey to landing your dream job.
            </p>
            <Link href="/dashboard/resume">
              <Button>Create Your First Resume</Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.map((resume, index) => (
              <Link key={resume._id} href={`/dashboard/resume/${resume._id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gray-50 rounded-xl p-5 border border-gray-200/50 hover:border-gray-300/50 hover:shadow-sm transition-all duration-200 cursor-pointer h-full flex flex-col group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200/50">
                      <span className="text-lg">📄</span>
                    </div>
                    <span className="text-xs text-secondary font-medium">
                      {new Date(resume.updatedAt || Date.now()).toLocaleDateString("en-US", { 
                        month: "short", 
                        day: "numeric" 
                      })}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-1 text-text group-hover:text-primary transition-colors">
                    {resume.name}
                  </h3>
                  <p className="text-sm text-secondary mb-4 flex-1 line-clamp-2">{resume.email}</p>
                  
                  {resume.skills && resume.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {resume.skills.slice(0, 3).map((skill, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-white border border-gray-200 text-text px-2.5 py-1 rounded-lg font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                      {resume.skills.length > 3 && (
                        <span className="text-xs text-secondary px-2.5 py-1">
                          +{resume.skills.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Premium Upgrade - Removed (payment features disabled) */}
    </div>
  );
}
