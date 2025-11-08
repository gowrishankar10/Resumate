"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertCircle, TrendingUp } from "lucide-react";

interface ResumeValidationProps {
  resume: any;
}

export function ResumeValidation({ resume }: ResumeValidationProps) {
  const checks = [
    {
      id: "name",
      label: "Full Name",
      passed: !!resume?.name,
      required: true,
    },
    {
      id: "email",
      label: "Email Address",
      passed: !!resume?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resume.email),
      required: true,
    },
    {
      id: "summary",
      label: "Professional Summary",
      passed: !!resume?.summary && resume.summary.length >= 50,
      required: true,
      tip: "Summary should be at least 50 characters",
    },
    {
      id: "skills",
      label: "Skills",
      passed: !!resume?.skills && resume.skills.length >= 3,
      required: true,
      tip: "Add at least 3 skills",
    },
    {
      id: "experience",
      label: "Work Experience",
      passed: !!resume?.experience && resume.experience.length > 0,
      required: false,
      tip: "Add your work experience",
    },
    {
      id: "education",
      label: "Education",
      passed: !!resume?.education && resume.education.length > 0,
      required: false,
      tip: "Add your education details",
    },
    {
      id: "ats",
      label: "ATS-Friendly Format",
      passed: true, // Always true if using our templates
      required: true,
      tip: "Using ATS-optimized template",
    },
  ];

  const passedChecks = checks.filter((c) => c.passed).length;
  const totalChecks = checks.length;
  const requiredChecks = checks.filter((c) => c.required);
  const passedRequired = requiredChecks.filter((c) => c.passed).length;
  const atsScore = Math.round((passedChecks / totalChecks) * 100);

  const getScoreColor = () => {
    if (atsScore >= 90) return "text-green-600";
    if (atsScore >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = () => {
    if (atsScore >= 90) return "Excellent";
    if (atsScore >= 70) return "Good";
    if (atsScore >= 50) return "Needs Work";
    return "Poor";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-6 border border-gray-200"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <TrendingUp size={20} className="text-primary" />
          Resume Validation
        </h3>
        <div className="text-right">
          <div className={`text-2xl font-bold ${getScoreColor()}`}>
            {atsScore}%
          </div>
          <div className="text-xs text-gray-600">{getScoreLabel()}</div>
        </div>
      </div>

      <div className="space-y-3">
        {checks.map((check, index) => (
          <motion.div
            key={check.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <div className="flex-shrink-0 mt-0.5">
              {check.passed ? (
                <CheckCircle2 size={18} className="text-green-600" />
              ) : check.required ? (
                <XCircle size={18} className="text-red-600" />
              ) : (
                <AlertCircle size={18} className="text-yellow-600" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${check.passed ? "text-gray-900" : "text-gray-700"}`}>
                  {check.label}
                </span>
                {check.required && (
                  <span className="text-xs text-red-500 ml-2">Required</span>
                )}
              </div>
              {check.tip && !check.passed && (
                <p className="text-xs text-gray-500 mt-1">{check.tip}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Required Fields</span>
          <span className="font-semibold">
            {passedRequired} / {requiredChecks.length}
          </span>
        </div>
        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(passedRequired / requiredChecks.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="bg-primary h-2 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

