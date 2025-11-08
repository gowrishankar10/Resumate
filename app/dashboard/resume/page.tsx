"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Resume } from "@/lib/types";
import { ResumeForm } from "@/components/ResumeBuilder/ResumeForm";
import { ResumePreview } from "@/components/ResumeBuilder/ResumePreview";
import { TemplateSelector, TemplateType } from "@/components/ResumeBuilder/ResumeTemplates";
import { resumeAPI } from "@/lib/api";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

export default function ResumeBuilderPage() {
  const router = useRouter();
  const [showPreview, setShowPreview] = useState(false);
  const [resumeData, setResumeData] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("classic");

  const handleSave = async (data: Resume) => {
    setLoading(true);
    try {
      const res = await resumeAPI.create(data);
      toast.success("Resume created successfully!");
      router.push(`/dashboard/resume/${res.data.resume._id}`);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header - Minimal */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-semibold mb-2 text-text tracking-tight">
          Resume Builder
        </h1>
        <p className="text-lg text-secondary font-normal">
          Create a professional resume in minutes
        </p>
      </motion.div>

      {/* Tabs - Clean Design */}
      <div className="flex gap-2 mb-8 p-1 bg-white rounded-xl border border-gray-200/50 w-fit">
        <button
          onClick={() => setShowPreview(false)}
          className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
            !showPreview
              ? "bg-text text-white shadow-sm"
              : "text-secondary hover:text-text"
          }`}
        >
          Form
        </button>
        <button
          onClick={() => {
            if (resumeData) {
              setShowPreview(true);
            } else {
              toast.warning("Please fill the form first");
            }
          }}
          className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
            showPreview
              ? "bg-text text-white shadow-sm"
              : "text-secondary hover:text-text"
          }`}
        >
          Preview
        </button>
      </div>

      {/* Template Selector - Always visible */}
      {resumeData && (
        <div className="mb-6">
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelectTemplate={setSelectedTemplate}
          />
        </div>
      )}

      {/* Content */}
      {showPreview && resumeData ? (
        <ResumePreview resume={resumeData} template={selectedTemplate} />
      ) : (
        <ResumeForm
          onSave={(data) => {
            setResumeData({ ...data, template: selectedTemplate });
            handleSave(data);
          }}
        />
      )}
    </div>
  );
}
