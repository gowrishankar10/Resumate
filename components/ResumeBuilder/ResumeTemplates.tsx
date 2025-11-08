"use client";

import { Resume } from "@/lib/types";

export type TemplateType = "classic" | "modern" | "premium";

interface TemplatePreviewProps {
  template: TemplateType;
  resume: Resume;
}

export function TemplatePreview({ template, resume }: TemplatePreviewProps) {
  switch (template) {
    case "classic":
      return <ClassicTemplate resume={resume} />;
    case "modern":
      return <ModernTemplate resume={resume} />;
    case "premium":
      return <PremiumTemplate resume={resume} />;
    default:
      return <ClassicTemplate resume={resume} />;
  }
}

// Classic Template - Single column, plain white, ATS-optimized
function ClassicTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header - ATS-friendly */}
      <div className="text-center mb-6 border-b-2 border-gray-300 pb-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase">{resume.name || "Your Name"}</h1>
        {resume.phone && <p className="text-sm text-gray-700">{resume.phone}</p>}
        {resume.email && <p className="text-sm text-gray-700">{resume.email}</p>}
      </div>

      {/* Summary Section */}
      {resume.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase border-b border-gray-300 pb-1">
            Professional Summary
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">{resume.summary}</p>
        </div>
      )}

      {/* Experience */}
      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase border-b border-gray-300 pb-1">
            Professional Experience
          </h2>
          {resume.experience.map((exp, idx) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-gray-900">{exp.title}</h3>
                  <p className="text-gray-700">{exp.company}</p>
                </div>
                <p className="text-sm text-gray-600">{exp.duration}</p>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {resume.skills && resume.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase border-b border-gray-300 pb-1">
            Skills
          </h2>
          <p className="text-sm text-gray-700">{resume.skills.join(" | ")}</p>
        </div>
      )}

      {/* Education */}
      {resume.education && resume.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase border-b border-gray-300 pb-1">
            Education
          </h2>
          {resume.education.map((edu, idx) => (
            <div key={idx} className="mb-2">
              <p className="font-bold text-gray-900">{edu.degree}</p>
              <p className="text-sm text-gray-700">{edu.institution}, {edu.year}</p>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {resume.certifications && resume.certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase border-b border-gray-300 pb-1">
            Certifications
          </h2>
          {resume.certifications.map((cert, idx) => (
            <div key={idx} className="mb-2">
              <p className="font-bold text-gray-900">{cert.name}</p>
              <p className="text-sm text-gray-700">{cert.issuer} {cert.date && `- ${cert.date}`}</p>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {resume.projects && resume.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase border-b border-gray-300 pb-1">
            Projects
          </h2>
          {resume.projects.map((project, idx) => (
            <div key={idx} className="mb-3">
              <h3 className="font-bold text-gray-900">{project.name}</h3>
              <p className="text-sm text-gray-700 leading-relaxed mt-1">{project.description}</p>
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-xs text-gray-600 mt-1">Technologies: {project.technologies.join(", ")}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Modern Template - Two-column, green accent, ATS-optimized
function ModernTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header with Green Accent */}
      <div className="border-l-4 border-solid mb-6 pb-4" style={{ borderColor: '#00C49A' }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#1E293B' }}>{resume.name || "Your Name"}</h1>
        <div className="text-sm" style={{ color: '#1E293B' }}>
          {resume.phone && <span>{resume.phone}</span>}
          {resume.phone && resume.email && <span className="mx-2">|</span>}
          {resume.email && <span>{resume.email}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Summary */}
          {resume.summary && (
            <div>
              <h2 className="text-base font-bold mb-2 uppercase" style={{ color: '#00C49A' }}>
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: '#1E293B' }}>{resume.summary}</p>
            </div>
          )}

          {/* Experience */}
          {resume.experience && resume.experience.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
                Professional Experience
              </h2>
              {resume.experience.map((exp, idx) => (
                <div key={idx} className="mb-4 pl-3 border-l-2" style={{ borderColor: '#00C49A' }}>
                  <h3 className="font-bold" style={{ color: '#1E293B' }}>{exp.title}</h3>
                  <p className="text-sm font-medium" style={{ color: '#00C49A' }}>{exp.company}</p>
                  <p className="text-xs mb-2" style={{ color: '#1E293B' }}>{exp.duration}</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#1E293B' }}>{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {resume.projects && resume.projects.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
                Projects
              </h2>
              {resume.projects.map((project, idx) => (
                <div key={idx} className="mb-3">
                  <h3 className="font-bold" style={{ color: '#1E293B' }}>{project.name}</h3>
                  <p className="text-sm leading-relaxed mt-1" style={{ color: '#1E293B' }}>{project.description}</p>
                  {project.technologies && project.technologies.length > 0 && (
                    <p className="text-xs mt-1" style={{ color: '#1E293B' }}>{project.technologies.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="md:col-span-1 space-y-6">
          {/* Skills */}
          {resume.skills && resume.skills.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-2 uppercase" style={{ color: '#00C49A' }}>
                Skills
              </h2>
              <div className="space-y-1">
                {resume.skills.map((skill, idx) => (
                  <p key={idx} className="text-sm" style={{ color: '#1E293B' }}>{skill}</p>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education && resume.education.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
                Education
              </h2>
              {resume.education.map((edu, idx) => (
                <div key={idx} className="mb-3">
                  <p className="font-bold text-sm" style={{ color: '#1E293B' }}>{edu.degree}</p>
                  <p className="text-xs" style={{ color: '#1E293B' }}>{edu.institution}</p>
                  <p className="text-xs" style={{ color: '#1E293B' }}>{edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {resume.certifications && resume.certifications.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
                Certifications
              </h2>
              {resume.certifications.map((cert, idx) => (
                <div key={idx} className="mb-2">
                  <p className="font-bold text-sm" style={{ color: '#1E293B' }}>{cert.name}</p>
                  <p className="text-xs" style={{ color: '#1E293B' }}>{cert.issuer}</p>
                  {cert.date && <p className="text-xs" style={{ color: '#1E293B' }}>{cert.date}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Premium Template - Light design with color highlights, ATS-optimized
function PremiumTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header with Color Highlight */}
      <div className="mb-6 pb-4" style={{ borderBottom: '3px solid #00C49A' }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#1E293B' }}>{resume.name || "Your Name"}</h1>
        <div className="flex flex-wrap gap-4 text-sm" style={{ color: '#1E293B' }}>
          {resume.phone && <span>{resume.phone}</span>}
          {resume.email && <span>{resume.email}</span>}
        </div>
      </div>

      {/* Summary */}
      {resume.summary && (
        <div className="mb-6 p-4 rounded" style={{ backgroundColor: '#F0FDF4' }}>
          <h2 className="text-base font-bold mb-2 uppercase" style={{ color: '#00C49A' }}>
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: '#1E293B' }}>{resume.summary}</p>
        </div>
      )}

      {/* Skills */}
      {resume.skills && resume.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
            Core Competencies
          </h2>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded text-sm font-medium"
                style={{ backgroundColor: '#00C49A', color: 'white' }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
            Professional Experience
          </h2>
          {resume.experience.map((exp, idx) => (
            <div key={idx} className="mb-4 pb-4" style={{ borderBottom: idx < resume.experience.length - 1 ? '1px solid #E2E8F0' : 'none' }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg" style={{ color: '#1E293B' }}>{exp.title}</h3>
                  <p className="font-medium text-sm" style={{ color: '#00C49A' }}>{exp.company}</p>
                </div>
                <p className="text-xs font-medium" style={{ color: '#1E293B' }}>{exp.duration}</p>
              </div>
              <p className="text-sm leading-relaxed mt-2" style={{ color: '#1E293B' }}>{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education & Certifications Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Education */}
        {resume.education && resume.education.length > 0 && (
          <div>
            <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
              Education
            </h2>
            {resume.education.map((edu, idx) => (
              <div key={idx} className="mb-3">
                <p className="font-bold text-sm" style={{ color: '#1E293B' }}>{edu.degree}</p>
                <p className="text-xs" style={{ color: '#1E293B' }}>{edu.institution}</p>
                <p className="text-xs" style={{ color: '#1E293B' }}>{edu.year}</p>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {resume.certifications && resume.certifications.length > 0 && (
          <div>
            <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
              Certifications
            </h2>
            {resume.certifications.map((cert, idx) => (
              <div key={idx} className="mb-3">
                <p className="font-bold text-sm" style={{ color: '#1E293B' }}>{cert.name}</p>
                <p className="text-xs" style={{ color: '#1E293B' }}>{cert.issuer}</p>
                {cert.date && <p className="text-xs" style={{ color: '#1E293B' }}>{cert.date}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Projects */}
      {resume.projects && resume.projects.length > 0 && (
        <div>
          <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>
            Key Projects
          </h2>
          {resume.projects.map((project, idx) => (
            <div key={idx} className="mb-4 p-3 rounded" style={{ backgroundColor: '#F0FDF4' }}>
              <h3 className="font-bold text-sm mb-1" style={{ color: '#1E293B' }}>{project.name}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#1E293B' }}>{project.description}</p>
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-xs mt-2 font-medium" style={{ color: '#00C49A' }}>
                  Technologies: {project.technologies.join(", ")}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Template Selector Component
interface TemplateSelectorProps {
  selectedTemplate: TemplateType;
  onSelectTemplate: (template: TemplateType) => void;
}

export function TemplateSelector({ selectedTemplate, onSelectTemplate }: TemplateSelectorProps) {
  const templates = [
    {
      id: "classic" as TemplateType,
      name: "Classic",
      description: "Single-column, ATS-friendly",
      preview: "Clean white layout",
    },
    {
      id: "modern" as TemplateType,
      name: "Modern",
      description: "Two-column with green accent",
      preview: "Professional layout",
    },
    {
      id: "premium" as TemplateType,
      name: "Premium",
      description: "Light design with highlights",
      preview: "Elegant design",
    },
  ];

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-text mb-4">Choose a Template</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template.id)}
            className={`p-5 rounded-xl border-2 transition-all text-left ${
              selectedTemplate === template.id
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-gray-200 hover:border-gray-300 bg-white"
            }`}
          >
            <div className="font-semibold text-base text-text mb-1">{template.name}</div>
            <div className="text-sm text-secondary mb-2">{template.description}</div>
            <div className="text-xs text-secondary">{template.preview}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
