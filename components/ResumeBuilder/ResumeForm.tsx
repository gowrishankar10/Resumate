"use client";

import { useState, useEffect } from "react";
import { Resume, Education, Experience, Project, Certification } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeFormProps {
  resume?: Resume;
  onSave: (data: Resume) => void;
  onCancel?: () => void;
}

export function ResumeForm({ resume, onSave, onCancel }: ResumeFormProps) {
  const [formData, setFormData] = useState<Resume>({
    userId: resume?.userId || "",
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

  const addSkill = () => {
    if (skillInput.trim()) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()],
      });
      setSkillInput("");
    }
  };

  const removeSkill = (index: number) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [
        ...formData.education,
        { degree: "", institution: "", year: "" },
      ],
    });
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const updated = [...formData.education];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, education: updated });
  };

  const removeEducation = (index: number) => {
    setFormData({
      ...formData,
      education: formData.education.filter((_, i) => i !== index),
    });
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experience: [
        ...formData.experience,
        { title: "", company: "", duration: "", description: "" },
      ],
    });
  };

  const updateExperience = (
    index: number,
    field: keyof Experience,
    value: string
  ) => {
    const updated = [...formData.experience];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, experience: updated });
  };

  const removeExperience = (index: number) => {
    setFormData({
      ...formData,
      experience: formData.experience.filter((_, i) => i !== index),
    });
  };

  const addProject = () => {
    setFormData({
      ...formData,
      projects: [
        ...formData.projects,
        { name: "", description: "", technologies: [] },
      ],
    });
  };

  const updateProject = (index: number, field: keyof Project, value: any) => {
    const updated = [...formData.projects];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, projects: updated });
  };

  const addProjectTech = (projectIndex: number, tech: string) => {
    if (tech.trim()) {
      const updated = [...formData.projects];
      updated[projectIndex].technologies.push(tech.trim());
      setFormData({ ...formData, projects: updated });
    }
  };

  const removeProject = (index: number) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((_, i) => i !== index),
    });
  };

  const addCertification = () => {
    setFormData({
      ...formData,
      certifications: [
        ...(formData.certifications || []),
        { name: "", issuer: "", date: "" },
      ],
    });
  };

  const updateCertification = (index: number, field: keyof Certification, value: string) => {
    const updated = [...(formData.certifications || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, certifications: updated });
  };

  const removeCertification = (index: number) => {
    setFormData({
      ...formData,
      certifications: formData.certifications?.filter((_, i) => i !== index) || [],
    });
  };

  return (
    <div className="space-y-6">
      {/* Basic Info */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 text-text">Basic Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-text">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
              placeholder="Gowrish"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-text">Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-text">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2 text-text">Professional Title</label>
            <input
              type="text"
              value={formData.title || ""}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
              placeholder="e.g., Senior Software Engineer"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2 text-text">Professional Summary</label>
            <textarea
              value={formData.summary || ""}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white resize-none"
              rows={4}
              placeholder="A brief summary of your professional background and key achievements..."
            />
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 text-text">Skills</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
            placeholder="Add a skill"
          />
          <Button onClick={addSkill} type="button" variant="secondary">Add</Button>
        </div>
        {formData.skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.skills.map((skill, idx) => (
              <span
                key={idx}
                className="bg-gray-100 border border-gray-200 text-text px-3 py-1.5 rounded-lg flex items-center gap-2 text-sm font-medium"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(idx)}
                  className="text-secondary hover:text-text transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Education */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-text">Education</h3>
          <Button onClick={addEducation} type="button" variant="secondary" size="sm">Add</Button>
        </div>
        <AnimatePresence>
          {formData.education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gray-50 rounded-xl p-4 mb-3 border border-gray-200/50"
            >
              <div className="grid md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => updateEducation(idx, "degree", e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                />
                <input
                  type="text"
                  placeholder="Institution"
                  value={edu.institution}
                  onChange={(e) => updateEducation(idx, "institution", e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) => updateEducation(idx, "year", e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                  />
                  <Button
                    onClick={() => removeEducation(idx)}
                    type="button"
                    variant="ghost"
                    size="sm"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Experience */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-text">Experience</h3>
          <Button onClick={addExperience} type="button" variant="secondary" size="sm">Add</Button>
        </div>
        <AnimatePresence>
          {formData.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gray-50 rounded-xl p-4 mb-3 border border-gray-200/50"
            >
              <div className="grid md:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Job Title"
                  value={exp.title}
                  onChange={(e) => updateExperience(idx, "title", e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) => updateExperience(idx, "company", e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                />
                <input
                  type="text"
                  placeholder="Duration (e.g., Jan 2020 - Present)"
                  value={exp.duration}
                  onChange={(e) => updateExperience(idx, "duration", e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white md:col-span-2"
                />
              </div>
              <textarea
                placeholder="Description"
                value={exp.description}
                onChange={(e) => updateExperience(idx, "description", e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white mb-2 resize-none"
                rows={3}
              />
              <Button
                onClick={() => removeExperience(idx)}
                type="button"
                variant="ghost"
                size="sm"
              >
                Remove
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Projects */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-text">Projects</h3>
          <Button onClick={addProject} type="button" variant="secondary" size="sm">Add</Button>
        </div>
        <AnimatePresence>
          {formData.projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gray-50 rounded-xl p-4 mb-3 border border-gray-200/50"
            >
              <input
                type="text"
                placeholder="Project Name"
                value={project.name}
                onChange={(e) => updateProject(idx, "name", e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white mb-3"
              />
              <textarea
                placeholder="Description"
                value={project.description}
                onChange={(e) => updateProject(idx, "description", e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white mb-3 resize-none"
                rows={3}
              />
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="Add technology"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const target = e.target as HTMLInputElement;
                      addProjectTech(idx, target.value);
                      target.value = "";
                    }
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                />
              </div>
              {project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="bg-white border border-gray-200 text-text px-3 py-1 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <Button
                onClick={() => removeProject(idx)}
                type="button"
                variant="ghost"
                size="sm"
              >
                Remove
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Certifications */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-text">Certifications</h3>
          <Button onClick={addCertification} type="button" variant="secondary" size="sm">Add</Button>
        </div>
        <AnimatePresence>
          {(formData.certifications || []).map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gray-50 rounded-xl p-4 mb-3 border border-gray-200/50"
            >
              <div className="grid md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Certification Name"
                  value={cert.name}
                  onChange={(e) => updateCertification(idx, "name", e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                />
                <input
                  type="text"
                  placeholder="Issuer"
                  value={cert.issuer}
                  onChange={(e) => updateCertification(idx, "issuer", e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Date"
                    value={cert.date || ""}
                    onChange={(e) => updateCertification(idx, "date", e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                  />
                  <Button
                    onClick={() => removeCertification(idx)}
                    type="button"
                    variant="ghost"
                    size="sm"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Save Button */}
      <div className="flex gap-4 pt-4">
        <Button 
          onClick={() => onSave(formData)} 
          className="flex-1 font-medium"
          disabled={!formData.name || !formData.email}
        >
          Save Resume
        </Button>
        {onCancel && (
          <Button onClick={onCancel} variant="outline" className="flex-1">
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}
