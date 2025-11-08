"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

interface ResumeBuilderFormProps {
  resume?: any;
  onSave: (data: any, status?: "draft" | "published") => void;
}

export function ResumeBuilderForm({ resume, onSave }: ResumeBuilderFormProps) {
  const [formData, setFormData] = useState({
    name: resume?.name || "",
    email: resume?.email || "",
    phone: resume?.phone || "",
    title: resume?.title || "",
    summary: resume?.summary || "",
    skills: resume?.skills || [],
    education: resume?.education || [],
    experience: resume?.experience || [],
    projects: resume?.projects || [],
    certifications: resume?.certifications || [],
  });

  const [skillInput, setSkillInput] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [showJDModal, setShowJDModal] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const [customizing, setCustomizing] = useState(false);
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [jdError, setJdError] = useState<string | null>(null);
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialMount = useRef(true);

  // Generate summary with AI
  const generateSummary = async () => {
    setLoadingAI(true);
    try {
      const res = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experience: formData.experience,
          skills: formData.skills,
        }),
      });
      const data = await res.json();
      if (data.summary) {
        setFormData({ ...formData, summary: data.summary });
      }
    } catch (error) {
      console.error("Error generating summary:", error);
    } finally {
      setLoadingAI(false);
    }
  };

  // Suggest bullet points for experience
  const suggestBulletPoints = async (index: number) => {
    const exp = formData.experience[index];
    if (!exp) return;

    setLoadingAI(true);
    try {
      const res = await fetch("/api/ai/bullet-points", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: exp.title,
          company: exp.company,
          description: exp.description,
        }),
      });
      const data = await res.json();
      if (data.bulletPoints && data.bulletPoints.length > 0) {
        const updated = [...formData.experience];
        updated[index].description = data.bulletPoints.join("\n");
        setFormData({ ...formData, experience: updated });
      }
    } catch (error) {
      console.error("Error generating bullet points:", error);
    } finally {
      setLoadingAI(false);
    }
  };

  // Customize resume for job description
  const customizeForJD = async () => {
    if (!jobDescription.trim()) return;

    setCustomizing(true);
    setMatchScore(null);
    setJdError(null);
    try {
      const userProfile = {
        name: formData.name,
        title: formData.title,
        summary: formData.summary,
        skills: formData.skills,
        experience: formData.experience,
        projects: formData.projects,
        education: formData.education,
      };

      const res = await fetch("/api/ai/customize-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription,
          userProfile,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const errorMessage = errorData.message || errorData.error || "Failed to customize resume";
        
        // Handle specific error types
        if (errorData.code === "QUOTA_EXCEEDED") {
          throw new Error("OpenAI API quota exceeded. Please add credits at https://platform.openai.com/account/billing");
        }
        if (errorData.code === "INVALID_API_KEY") {
          throw new Error("Invalid OpenAI API key. Please check your configuration.");
        }
        
        throw new Error(errorMessage);
      }

      const customized = await res.json();
      setMatchScore(customized.match_score || 0);

      // Update form data with customized resume
      if (customized.header) {
        setFormData({
          ...formData,
          name: customized.header.name || formData.name,
          title: customized.header.title || formData.title,
          summary: customized.summary || formData.summary,
          skills: customized.skills || formData.skills,
          experience: customized.experience?.map((exp: any) => ({
            title: exp.role || "",
            company: exp.company || "",
            duration: `${exp.start} - ${exp.end}`,
            description: exp.bullets?.join("\n") || "",
          })) || formData.experience,
          projects: customized.projects?.map((proj: any) => ({
            name: proj.name || "",
            description: `${proj.one_liner}\n\nTechnologies: ${proj.technologies?.join(", ")}\nImpact: ${proj.impact}`,
            technologies: proj.technologies || [],
          })) || formData.projects,
          education: customized.education?.map((edu: any) => ({
            degree: edu.degree || "",
            institution: edu.school || "",
            year: edu.year || "",
          })) || formData.education,
        });
      }

      setShowJDModal(false);
      setJobDescription("");
    } catch (error: any) {
      console.error("Error customizing resume:", error);
      const errorMessage = error.message || "Failed to customize resume. Please try again.";
      setJdError(errorMessage);
      // Keep modal open so user can see the error
    } finally {
      setCustomizing(false);
    }
  };

  const addItem = (section: string) => {
    const templates = {
      education: { degree: "", institution: "", year: "" },
      experience: { title: "", company: "", duration: "", description: "" },
      projects: { name: "", description: "", technologies: [] },
      certifications: { name: "", issuer: "", date: "" },
    };

    setFormData({
      ...formData,
      [section]: [...formData[section as keyof typeof formData], templates[section as keyof typeof templates]],
    });
  };

  const removeItem = (section: string, index: number) => {
    setFormData({
      ...formData,
      [section]: formData[section as keyof typeof formData].filter((_: any, i: number) => i !== index),
    });
  };

  const updateItem = (section: string, index: number, field: string, value: any) => {
    const updated = [...formData[section as keyof typeof formData]];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, [section]: updated });
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput("");
    }
  };

  // Auto-save functionality
  useEffect(() => {
    // Skip auto-save on initial mount
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Only auto-save if we have minimum required fields
    if (formData.name && formData.email && resume) {
      // Clear existing timeout
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
      
      // Set new timeout for auto-save (3 seconds after last change)
      autoSaveTimeoutRef.current = setTimeout(() => {
        onSave(formData, resume.status || "draft");
      }, 3000);
    }
    
    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [formData]);

  return (
    <div className="space-y-6">
      {/* JD Customization Modal - Disabled (AI features temporarily unavailable) */}
      {/* {showJDModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-semibold font-heading">Customize Resume for Job</h3>
              <button
                onClick={() => {
                  setShowJDModal(false);
                  setJobDescription("");
                  setMatchScore(null);
                  setJdError(null);
                }}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Paste the job description below to automatically tailor your resume with ATS-optimized keywords and formatting.
            </p>
            {jdError && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-700 font-medium mb-1">⚠️ Error</p>
                <p className="text-sm text-red-600">{jdError}</p>
                {jdError.includes("quota") && (
                  <a 
                    href="https://platform.openai.com/account/billing" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-red-700 underline mt-2 inline-block"
                  >
                    Add credits to your OpenAI account →
                  </a>
                )}
              </div>
            )}
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the complete job description here..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white resize-none mb-4"
              rows={12}
            />
            {matchScore !== null && (
              <div className="mb-4 p-4 bg-primary/10 rounded-xl">
                <p className="text-sm font-medium text-primary mb-2">Match Score: {matchScore}%</p>
                <div className="w-full bg-white/50 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${matchScore}%` }}
                  />
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <Button
                onClick={customizeForJD}
                disabled={!jobDescription.trim() || customizing}
                className="flex-1"
              >
                {customizing ? "Customizing..." : "✨ Customize Resume"}
              </Button>
              <Button
                onClick={() => {
                  setShowJDModal(false);
                  setJobDescription("");
                  setMatchScore(null);
                  setJdError(null);
                }}
                variant="ghost"
              >
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )} */}

      {/* JD Customize Button - Disabled (AI features temporarily unavailable) */}
      {/* <div className="glass rounded-2xl p-4 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold font-heading mb-1">🎯 Job-Specific Resume</h3>
            <p className="text-sm text-gray-600">Tailor your resume to match any job description with AI</p>
          </div>
          <Button onClick={() => setShowJDModal(true)} variant="primary">
            Customize for Job
          </Button>
        </div>
      </div> */}

      {/* Basic Info */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold mb-4 font-heading">Personal Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Professional Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              placeholder="e.g., Senior Software Engineer"
            />
          </div>
        </div>
      </div>

            {/* Summary with AI - Disabled */}
            <div className="glass rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold font-heading">Professional Summary</h3>
                {/* AI feature temporarily disabled */}
                {/* <Button onClick={generateSummary} disabled={loadingAI || !formData.experience.length} variant="secondary" size="sm">
                  {loadingAI ? "Generating..." : "🤖 Generate with AI"}
                </Button> */}
              </div>
        <textarea
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white resize-none"
          rows={4}
          placeholder="Write a brief professional summary or use AI to generate one..."
        />
      </div>

      {/* Skills */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold mb-4 font-heading">Skills</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
            placeholder="Add a skill"
          />
          <Button onClick={addSkill}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.skills.map((skill: string, idx: number) => (
            <span key={idx} className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2">
              {skill}
               <button onClick={() => setFormData({ ...formData, skills: formData.skills.filter((_: string, i: number) => i !== idx) })} className="hover:text-primary/70">&times;</button>
            </span>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="glass rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold font-heading">Experience</h3>
          <Button onClick={() => addItem("experience")} variant="secondary" size="sm">Add</Button>
        </div>
        {formData.experience.map((exp: any, idx: number) => (
          <div key={idx} className="bg-white/50 rounded-xl p-4 mb-4 border border-gray-200">
            <div className="grid md:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                placeholder="Job Title"
                value={exp.title || ""}
                onChange={(e) => updateItem("experience", idx, "title", e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
              <input
                type="text"
                placeholder="Company"
                value={exp.company || ""}
                onChange={(e) => updateItem("experience", idx, "company", e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
              <input
                type="text"
                placeholder="Duration (e.g., Jan 2020 - Present)"
                value={exp.duration || ""}
                onChange={(e) => updateItem("experience", idx, "duration", e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white md:col-span-2"
              />
            </div>
            <div className="flex gap-2 mb-2">
              <textarea
                placeholder="Description / Responsibilities"
                value={exp.description || ""}
                onChange={(e) => updateItem("experience", idx, "description", e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white resize-none"
                rows={3}
              />
                    {/* AI feature temporarily disabled */}
                    {/* <Button onClick={() => suggestBulletPoints(idx)} disabled={loadingAI} variant="ghost" size="sm" className="whitespace-nowrap">
                      🤖 AI
                    </Button> */}
            </div>
            <Button onClick={() => removeItem("experience", idx)} variant="ghost" size="sm">Remove</Button>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="glass rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold font-heading">Education</h3>
          <Button onClick={() => addItem("education")} variant="secondary" size="sm">Add</Button>
        </div>
        {formData.education.map((edu: any, idx: number) => (
          <div key={idx} className="bg-white/50 rounded-xl p-4 mb-3 border border-gray-200">
            <div className="grid md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Degree"
                value={edu.degree || ""}
                onChange={(e) => updateItem("education", idx, "degree", e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
              <input
                type="text"
                placeholder="Institution"
                value={edu.institution || ""}
                onChange={(e) => updateItem("education", idx, "institution", e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Year"
                  value={edu.year || ""}
                  onChange={(e) => updateItem("education", idx, "year", e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
                <Button onClick={() => removeItem("education", idx)} variant="ghost" size="sm">Remove</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div className="glass rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold font-heading">Projects</h3>
          <Button onClick={() => addItem("projects")} variant="secondary" size="sm">Add</Button>
        </div>
        {formData.projects.map((project: any, idx: number) => (
          <div key={idx} className="bg-white/50 rounded-xl p-4 mb-3 border border-gray-200">
            <input
              type="text"
              placeholder="Project Name"
              value={project.name || ""}
              onChange={(e) => updateItem("projects", idx, "name", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white mb-3"
            />
            <textarea
              placeholder="Description"
              value={project.description || ""}
              onChange={(e) => updateItem("projects", idx, "description", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white mb-3 resize-none"
              rows={3}
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Technologies (comma separated)"
                value={(project.technologies || []).join(", ")}
                onChange={(e) => updateItem("projects", idx, "technologies", e.target.value.split(",").map(t => t.trim()))}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
              <Button onClick={() => removeItem("projects", idx)} variant="ghost" size="sm">Remove</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="glass rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold font-heading">Certifications</h3>
          <Button onClick={() => addItem("certifications")} variant="secondary" size="sm">Add</Button>
        </div>
        {formData.certifications.map((cert: any, idx: number) => (
          <div key={idx} className="bg-white/50 rounded-xl p-4 mb-3 border border-gray-200">
            <div className="grid md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Certification Name"
                value={cert.name || ""}
                onChange={(e) => updateItem("certifications", idx, "name", e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
              <input
                type="text"
                placeholder="Issuer"
                value={cert.issuer || ""}
                onChange={(e) => updateItem("certifications", idx, "issuer", e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Date"
                  value={cert.date || ""}
                  onChange={(e) => updateItem("certifications", idx, "date", e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
                <Button onClick={() => removeItem("certifications", idx)} variant="ghost" size="sm">Remove</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Save Buttons - Perfectly Aligned */}
      <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
        <Button 
          onClick={() => onSave(formData, "draft")} 
          variant="outline" 
          size="md"
          className="flex-1 sm:flex-none sm:min-w-[180px]" 
          disabled={!formData.name || !formData.email}
        >
          <span className="whitespace-nowrap">Save as Draft</span>
        </Button>
        <Button 
          onClick={() => onSave(formData, "published")} 
          variant="primary"
          size="md"
          className="flex-1 sm:flex-none sm:min-w-[180px]" 
          disabled={!formData.name || !formData.email}
        >
          <span className="whitespace-nowrap">Save & Publish</span>
        </Button>
      </div>
    </div>
  );
}

