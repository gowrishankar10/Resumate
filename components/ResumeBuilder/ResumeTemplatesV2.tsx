"use client";

import { Resume } from "@/lib/types";

export type TemplateType = "classic" | "modern" | "professional" | "minimal" | "corporate" | "tech" | "creative" | "executive";

// Template 1: Classic (Free)
export function ClassicTemplate({ resume }: { resume: Resume }) {
  const primaryColor = (resume as any).primaryColor || '#00C49A';
  const accentColor = (resume as any).accentColor || '#4AE3B5';
  
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="text-center mb-6 border-b-2 pb-4" style={{ borderColor: primaryColor }}>
        <h1 className="text-3xl font-bold mb-2 uppercase" style={{ color: primaryColor }}>{resume.name || "Your Name"}</h1>
        {resume.title && <p className="text-lg mb-2" style={{ color: '#1C1C1C' }}>{resume.title}</p>}
        <div className="text-sm" style={{ color: '#1C1C1C' }}>
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && resume.email && <span className="mx-2">•</span>}
          {resume.phone && <span>{resume.phone}</span>}
        </div>
      </div>

      {resume.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>Professional Summary</h2>
          <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{resume.summary}</p>
        </div>
      )}

      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3 uppercase border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>Professional Experience</h2>
          {resume.experience.map((exp: any, idx: number) => (
            <div key={idx} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold" style={{ color: primaryColor }}>{exp.role || exp.title}</h3>
                  <p style={{ color: '#1C1C1C' }}>{exp.company}</p>
                </div>
                <p className="text-sm" style={{ color: '#666' }}>{exp.start && exp.end ? `${exp.start} - ${exp.end}` : exp.duration}</p>
              </div>
              <p className="text-sm leading-relaxed mt-2 whitespace-pre-line" style={{ color: '#1C1C1C' }}>{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {resume.skills && resume.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase border-b pb-1" style={{ color: primaryColor, borderColor: primaryColor }}>Skills</h2>
          <p className="text-sm" style={{ color: '#1C1C1C' }}>{resume.skills.join(" | ")}</p>
        </div>
      )}

      {resume.education && resume.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase border-b border-gray-300 pb-1">Education</h2>
          {resume.education.map((edu: any, idx: number) => (
            <div key={idx} className="mb-2">
              <p className="font-bold text-gray-900">{edu.degree}</p>
              <p className="text-sm text-gray-700">{edu.institution}, {edu.year}</p>
            </div>
          ))}
        </div>
      )}

      {resume.certifications && resume.certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase border-b border-gray-300 pb-1">Certifications</h2>
          {resume.certifications.map((cert: any, idx: number) => (
            <div key={idx} className="mb-2">
              <p className="font-bold text-gray-900">{cert.name}</p>
              <p className="text-sm text-gray-700">{cert.issuer} {cert.date && `- ${cert.date}`}</p>
            </div>
          ))}
        </div>
      )}

      {resume.projects && resume.projects.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase border-b border-gray-300 pb-1">Projects</h2>
          {resume.projects.map((project: any, idx: number) => (
            <div key={idx} className="mb-3">
              <h3 className="font-bold text-gray-900">{project.name}</h3>
              <p className="text-sm text-gray-700 leading-relaxed mt-1">{project.description}</p>
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-xs text-gray-600 mt-1">Tech: {project.technologies.join(", ")}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Template 2: Modern (Free)
export function ModernTemplate({ resume }: { resume: Resume }) {
  const primaryColor = (resume as any).primaryColor || '#00C49A';
  const accentColor = (resume as any).accentColor || '#4AE3B5';
  const textColor = '#1C1C1C';
  
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="border-l-4 mb-6 pb-4" style={{ borderColor: primaryColor }}>
        <h1 className="text-3xl font-semibold mb-2" style={{ color: textColor }}>{resume.name || "Your Name"}</h1>
        {resume.title && <p className="text-base mb-2" style={{ color: primaryColor }}>{resume.title}</p>}
        <div className="text-sm" style={{ color: textColor }}>
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && resume.email && <span className="mx-2">•</span>}
          {resume.phone && <span>{resume.phone}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {resume.summary && (
            <div>
              <h2 className="text-base font-bold mb-2 uppercase" style={{ color: primaryColor }}>Professional Summary</h2>
              <p className="text-sm leading-relaxed" style={{ color: textColor }}>{resume.summary}</p>
            </div>
          )}

          {resume.experience && resume.experience.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-4 uppercase" style={{ color: primaryColor }}>Professional Experience</h2>
              {resume.experience.map((exp: any, idx: number) => (
                <div key={idx} className="mb-4 pl-3 border-l-2" style={{ borderColor: primaryColor }}>
                  <h3 className="font-bold" style={{ color: textColor }}>{exp.role || exp.title}</h3>
                  <p className="text-sm font-medium" style={{ color: primaryColor }}>{exp.company}</p>
                  <p className="text-xs mb-2" style={{ color: textColor }}>{exp.start && exp.end ? `${exp.start} - ${exp.end}` : exp.duration}</p>
                  <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: textColor }}>{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {resume.projects && resume.projects.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-4 uppercase" style={{ color: '#00C49A' }}>Projects</h2>
              {resume.projects.map((project: any, idx: number) => (
                <div key={idx} className="mb-3">
                  <h3 className="font-bold" style={{ color: '#1C1C1C' }}>{project.name}</h3>
                  <p className="text-sm leading-relaxed mt-1" style={{ color: '#1C1C1C' }}>{project.description}</p>
                  {project.technologies && project.technologies.length > 0 && (
                    <p className="text-xs mt-1" style={{ color: '#1C1C1C' }}>{project.technologies.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-1 space-y-6">
          {resume.skills && resume.skills.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-2 uppercase" style={{ color: '#00C49A' }}>Skills</h2>
              <div className="space-y-1">
                {resume.skills.map((skill: string, idx: number) => (
                  <p key={idx} className="text-sm" style={{ color: '#1C1C1C' }}>{skill}</p>
                ))}
              </div>
            </div>
          )}

          {resume.education && resume.education.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Education</h2>
              {resume.education.map((edu: any, idx: number) => (
                <div key={idx} className="mb-3">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{edu.degree}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.institution}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {resume.certifications && resume.certifications.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Certifications</h2>
              {resume.certifications.map((cert: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{cert.name}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.issuer}</p>
                  {cert.date && <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.date}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Template 3: Professional (Free)
export function ProfessionalTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white overflow-hidden max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="bg-gray-900 text-white p-6">
        <h1 className="text-2xl font-semibold mb-2">{resume.name || "Your Name"}</h1>
        {resume.title && <p className="text-base mb-4 text-gray-300">{resume.title}</p>}
        <div className="space-y-1 text-sm">
          {resume.email && <p>{resume.email}</p>}
          {resume.phone && <p>{resume.phone}</p>}
        </div>
      </div>

      <div className="p-6">
        {resume.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: '#1C1C1C' }}>Professional Summary</h2>
            <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{resume.summary}</p>
          </div>
        )}

        {resume.skills && resume.skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: '#1C1C1C' }}>Skills</h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill: string, idx: number) => (
                <span key={idx} className="text-sm bg-gray-100 px-3 py-1 rounded-lg" style={{ color: '#1C1C1C' }}>{skill}</span>
              ))}
            </div>
          </div>
        )}

        {resume.experience && resume.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: '#1C1C1C' }}>Experience</h2>
            {resume.experience.map((exp: any, idx: number) => (
              <div key={idx} className="mb-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold" style={{ color: '#1C1C1C' }}>{exp.title}</h3>
                  <span className="text-xs" style={{ color: '#1C1C1C' }}>{exp.duration}</span>
                </div>
                <p className="text-sm font-medium mb-1" style={{ color: '#00C49A' }}>{exp.company}</p>
                <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{exp.description}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resume.education && resume.education.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-3" style={{ color: '#1C1C1C' }}>Education</h2>
              {resume.education.map((edu: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <p className="font-medium text-sm" style={{ color: '#1C1C1C' }}>{edu.degree}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.institution} • {edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {resume.certifications && resume.certifications.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-3" style={{ color: '#1C1C1C' }}>Certifications</h2>
              {resume.certifications.map((cert: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <p className="font-medium text-sm" style={{ color: '#1C1C1C' }}>{cert.name}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.issuer} {cert.date && `• ${cert.date}`}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {resume.projects && resume.projects.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: '#1C1C1C' }}>Projects</h2>
            {resume.projects.map((project: any, idx: number) => (
              <div key={idx} className="mb-3">
                <h3 className="font-semibold text-sm" style={{ color: '#1C1C1C' }}>{project.name}</h3>
                <p className="text-sm leading-relaxed mt-1" style={{ color: '#1C1C1C' }}>{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-xs mt-1 font-medium" style={{ color: '#00C49A' }}>Tech: {project.technologies.join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Template 4: Minimal (Free)
export function MinimalTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="mb-6 pb-4" style={{ borderBottom: '2px solid #00C49A' }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#1C1C1C' }}>{resume.name || "Your Name"}</h1>
        {resume.title && <p className="text-base mb-2 font-medium" style={{ color: '#00C49A' }}>{resume.title}</p>}
        <div className="flex flex-wrap gap-3 text-sm" style={{ color: '#1C1C1C' }}>
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && <span>{resume.phone}</span>}
        </div>
      </div>

      {resume.summary && (
        <div className="mb-6 p-4 rounded" style={{ backgroundColor: '#F0FDF4' }}>
          <h2 className="text-base font-bold mb-2 uppercase" style={{ color: '#00C49A' }}>Summary</h2>
          <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{resume.summary}</p>
        </div>
      )}

      {resume.skills && resume.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Core Competencies</h2>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill: string, idx: number) => (
              <span key={idx} className="px-3 py-1 rounded text-sm font-medium text-white" style={{ backgroundColor: '#00C49A' }}>{skill}</span>
            ))}
          </div>
        </div>
      )}

      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Experience</h2>
          {resume.experience.map((exp: any, idx: number) => (
            <div key={idx} className="mb-4 pb-4" style={{ borderBottom: idx < resume.experience.length - 1 ? '1px solid #E2E8F0' : 'none' }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg" style={{ color: '#1C1C1C' }}>{exp.title}</h3>
                  <p className="font-medium text-sm" style={{ color: '#00C49A' }}>{exp.company}</p>
                </div>
                <p className="text-xs font-medium" style={{ color: '#1C1C1C' }}>{exp.duration}</p>
              </div>
              <p className="text-sm leading-relaxed mt-2" style={{ color: '#1C1C1C' }}>{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {resume.education && resume.education.length > 0 && (
          <div>
            <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Education</h2>
            {resume.education.map((edu: any, idx: number) => (
              <div key={idx} className="mb-3">
                <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{edu.degree}</p>
                <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.institution}</p>
                <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.year}</p>
              </div>
            ))}
          </div>
        )}

        {resume.certifications && resume.certifications.length > 0 && (
          <div>
            <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Certifications</h2>
            {resume.certifications.map((cert: any, idx: number) => (
              <div key={idx} className="mb-3">
                <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{cert.name}</p>
                <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.issuer}</p>
                {cert.date && <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.date}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {resume.projects && resume.projects.length > 0 && (
        <div>
          <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Key Projects</h2>
          {resume.projects.map((project: any, idx: number) => (
            <div key={idx} className="mb-4 p-3 rounded" style={{ backgroundColor: '#F0FDF4' }}>
              <h3 className="font-bold text-sm mb-1" style={{ color: '#1C1C1C' }}>{project.name}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{project.description}</p>
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-xs mt-2 font-medium" style={{ color: '#00C49A' }}>Technologies: {project.technologies.join(", ")}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Template 5: Corporate (Free)
export function CorporateTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="bg-gray-800 text-white p-6 mb-6">
        <h1 className="text-3xl font-bold mb-2">{resume.name || "Your Name"}</h1>
        {resume.title && <p className="text-lg text-gray-300 mb-3">{resume.title}</p>}
        <div className="flex flex-wrap gap-4 text-sm">
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && <span>{resume.phone}</span>}
        </div>
      </div>

      {resume.summary && (
        <div className="mb-6 p-4 bg-gray-50 rounded">
          <h2 className="text-lg font-bold mb-2 uppercase" style={{ color: '#1C1C1C' }}>Professional Summary</h2>
          <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{resume.summary}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          {resume.experience && resume.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-3 uppercase border-b-2 pb-2" style={{ color: '#1C1C1C', borderColor: '#00C49A' }}>Work Experience</h2>
              {resume.experience.map((exp: any, idx: number) => (
                <div key={idx} className="mb-4">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: '#1C1C1C' }}>{exp.title}</h3>
                      <p className="text-sm font-semibold" style={{ color: '#00C49A' }}>{exp.company}</p>
                    </div>
                    <p className="text-xs font-medium" style={{ color: '#1C1C1C' }}>{exp.duration}</p>
                  </div>
                  <p className="text-sm leading-relaxed mt-2" style={{ color: '#1C1C1C' }}>{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {resume.projects && resume.projects.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-3 uppercase border-b-2 pb-2" style={{ color: '#1C1C1C', borderColor: '#00C49A' }}>Projects</h2>
              {resume.projects.map((project: any, idx: number) => (
                <div key={idx} className="mb-3">
                  <h3 className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{project.name}</h3>
                  <p className="text-sm leading-relaxed mt-1" style={{ color: '#1C1C1C' }}>{project.description}</p>
                  {project.technologies && project.technologies.length > 0 && (
                    <p className="text-xs mt-1" style={{ color: '#00C49A' }}>{project.technologies.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-1 space-y-6">
          {resume.skills && resume.skills.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#1C1C1C' }}>Skills</h2>
              <div className="space-y-2">
                {resume.skills.map((skill: string, idx: number) => (
                  <div key={idx} className="text-sm py-1 px-2 bg-gray-100 rounded" style={{ color: '#1C1C1C' }}>{skill}</div>
                ))}
              </div>
            </div>
          )}

          {resume.education && resume.education.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#1C1C1C' }}>Education</h2>
              {resume.education.map((edu: any, idx: number) => (
                <div key={idx} className="mb-3">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{edu.degree}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.institution}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {resume.certifications && resume.certifications.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#1C1C1C' }}>Certifications</h2>
              {resume.certifications.map((cert: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{cert.name}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.issuer}</p>
                  {cert.date && <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.date}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Template 6: Tech (Free)
export function TechTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="mb-6 pb-4 border-b-4" style={{ borderColor: '#00C49A' }}>
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#1C1C1C' }}>{resume.name || "Your Name"}</h1>
        {resume.title && <p className="text-xl font-medium mb-3" style={{ color: '#00C49A' }}>{resume.title}</p>}
        <div className="flex flex-wrap gap-4 text-sm" style={{ color: '#1C1C1C' }}>
          {resume.email && <span>📧 {resume.email}</span>}
          {resume.phone && <span>📱 {resume.phone}</span>}
        </div>
      </div>

      {resume.summary && (
        <div className="mb-6 p-4 rounded-lg border-l-4" style={{ backgroundColor: '#F0FDF4', borderColor: '#00C49A' }}>
          <h2 className="text-base font-bold mb-2 uppercase" style={{ color: '#00C49A' }}>About</h2>
          <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{resume.summary}</p>
        </div>
      )}

      {resume.skills && resume.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3 uppercase" style={{ color: '#1C1C1C' }}>Technical Skills</h2>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill: string, idx: number) => (
              <span key={idx} className="px-3 py-1 rounded-full text-sm font-medium text-white" style={{ backgroundColor: '#00C49A' }}>{skill}</span>
            ))}
          </div>
        </div>
      )}

      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-4 uppercase border-b-2 pb-2" style={{ color: '#1C1C1C', borderColor: '#00C49A' }}>Experience</h2>
          {resume.experience.map((exp: any, idx: number) => (
            <div key={idx} className="mb-5 pl-4 border-l-4" style={{ borderColor: '#00C49A' }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg" style={{ color: '#1C1C1C' }}>{exp.title}</h3>
                  <p className="text-sm font-semibold" style={{ color: '#00C49A' }}>{exp.company}</p>
                </div>
                <p className="text-xs font-medium" style={{ color: '#1C1C1C' }}>{exp.duration}</p>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {resume.projects && resume.projects.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3 uppercase" style={{ color: '#1C1C1C' }}>Projects</h2>
            {resume.projects.map((project: any, idx: number) => (
              <div key={idx} className="mb-4 p-3 rounded-lg border" style={{ borderColor: '#00C49A' }}>
                <h3 className="font-bold text-sm mb-1" style={{ color: '#1C1C1C' }}>{project.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-xs mt-2 font-medium" style={{ color: '#00C49A' }}>🔧 {project.technologies.join(" • ")}</p>
                )}
              </div>
            ))}
          </div>
        )}

        <div>
          {resume.education && resume.education.length > 0 && (
            <div className="mb-4">
              <h2 className="text-lg font-bold mb-3 uppercase" style={{ color: '#1C1C1C' }}>Education</h2>
              {resume.education.map((edu: any, idx: number) => (
                <div key={idx} className="mb-3">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{edu.degree}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.institution}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {resume.certifications && resume.certifications.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3 uppercase" style={{ color: '#1C1C1C' }}>Certifications</h2>
              {resume.certifications.map((cert: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{cert.name}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.issuer} {cert.date && `(${cert.date})`}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Template 7: Creative (Free)
export function CreativeTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-1" style={{ color: '#1C1C1C' }}>{resume.name || "Your Name"}</h1>
            {resume.title && <p className="text-base font-medium" style={{ color: '#00C49A' }}>{resume.title}</p>}
          </div>
          <div className="text-right text-sm" style={{ color: '#1C1C1C' }}>
            {resume.email && <p>{resume.email}</p>}
            {resume.phone && <p>{resume.phone}</p>}
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r" style={{ background: 'linear-gradient(to right, #00C49A, #4AE3B5)' }}></div>
      </div>

      {resume.summary && (
        <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#F0FDF4', borderLeft: '4px solid #00C49A' }}>
          <h2 className="text-base font-bold mb-2 uppercase" style={{ color: '#00C49A' }}>Summary</h2>
          <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{resume.summary}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {resume.skills && resume.skills.length > 0 && (
          <div>
            <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Skills</h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill: string, idx: number) => (
                <span key={idx} className="px-3 py-1 rounded-full text-xs font-medium border-2" style={{ borderColor: '#00C49A', color: '#00C49A' }}>{skill}</span>
              ))}
            </div>
          </div>
        )}

        {resume.education && resume.education.length > 0 && (
          <div>
            <h2 className="text-base font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Education</h2>
            {resume.education.map((edu: any, idx: number) => (
              <div key={idx} className="mb-3">
                <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{edu.degree}</p>
                <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.institution} • {edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-4 uppercase" style={{ color: '#00C49A' }}>Experience</h2>
          {resume.experience.map((exp: any, idx: number) => (
            <div key={idx} className="mb-4 pl-4 border-l-4" style={{ borderColor: '#00C49A' }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-base" style={{ color: '#1C1C1C' }}>{exp.title}</h3>
                  <p className="text-sm font-medium" style={{ color: '#00C49A' }}>{exp.company}</p>
                </div>
                <p className="text-xs font-medium" style={{ color: '#1C1C1C' }}>{exp.duration}</p>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#1C1C1C' }}>{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {resume.projects && resume.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-4 uppercase" style={{ color: '#00C49A' }}>Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resume.projects.map((project: any, idx: number) => (
              <div key={idx} className="p-4 rounded-lg border-2" style={{ borderColor: '#00C49A' }}>
                <h3 className="font-bold text-sm mb-2" style={{ color: '#1C1C1C' }}>{project.name}</h3>
                <p className="text-sm leading-relaxed mb-2" style={{ color: '#1C1C1C' }}>{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-xs font-medium" style={{ color: '#00C49A' }}>{project.technologies.join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {resume.certifications && resume.certifications.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-3 uppercase" style={{ color: '#00C49A' }}>Certifications</h2>
          <div className="flex flex-wrap gap-3">
            {resume.certifications.map((cert: any, idx: number) => (
              <div key={idx} className="px-3 py-2 rounded border" style={{ borderColor: '#00C49A' }}>
                <p className="font-bold text-xs" style={{ color: '#1C1C1C' }}>{cert.name}</p>
                <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Template 8: Executive (Premium)
export function ExecutiveTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="flex items-start justify-between mb-6 pb-4 border-b-2" style={{ borderColor: '#00C49A' }}>
        <div>
          <h1 className="text-3xl font-bold mb-1" style={{ color: '#1C1C1C' }}>{resume.name || "Your Name"}</h1>
          {resume.title && <p className="text-base font-medium" style={{ color: '#00C49A' }}>{resume.title}</p>}
        </div>
        <div className="text-right text-sm" style={{ color: '#1C1C1C' }}>
          {resume.email && <p>{resume.email}</p>}
          {resume.phone && <p>{resume.phone}</p>}
        </div>
      </div>

      {resume.summary && (
        <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#F0FDF4', borderLeft: '4px solid #00C49A' }}>
          <p className="text-sm leading-relaxed font-medium" style={{ color: '#1C1C1C' }}>{resume.summary}</p>
        </div>
      )}

      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-bold mb-4 uppercase pb-1" style={{ color: '#00C49A', borderBottom: '2px solid #00C49A' }}>Executive Experience</h2>
          {resume.experience.map((exp: any, idx: number) => (
            <div key={idx} className="mb-5 pl-4 border-l-4" style={{ borderColor: '#00C49A' }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg" style={{ color: '#1C1C1C' }}>{exp.title}</h3>
                  <p className="text-sm font-semibold" style={{ color: '#00C49A' }}>{exp.company}</p>
                </div>
                <p className="text-xs font-medium" style={{ color: '#1C1C1C' }}>{exp.duration}</p>
              </div>
              <div className="text-sm leading-relaxed mt-2" style={{ color: '#1C1C1C' }}>
                {exp.description.split('\n').map((line: string, i: number) => (
                  <p key={i} className="mb-1">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
        {resume.skills && resume.skills.length > 0 && (
          <div>
            <h2 className="text-base font-bold mb-3 uppercase pb-1" style={{ color: '#00C49A', borderBottom: '2px solid #00C49A' }}>Core Skills</h2>
            <div className="space-y-1">
              {resume.skills.map((skill: string, idx: number) => (
                <p key={idx} className="text-sm font-medium" style={{ color: '#1C1C1C' }}>• {skill}</p>
              ))}
            </div>
          </div>
        )}

        <div>
          {resume.education && resume.education.length > 0 && (
            <div className="mb-4">
              <h2 className="text-base font-bold mb-3 uppercase pb-1" style={{ color: '#00C49A', borderBottom: '2px solid #00C49A' }}>Education</h2>
              {resume.education.map((edu: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{edu.degree}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{edu.institution}, {edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {resume.certifications && resume.certifications.length > 0 && (
            <div>
              <h2 className="text-base font-bold mb-3 uppercase pb-1" style={{ color: '#00C49A', borderBottom: '2px solid #00C49A' }}>Certifications</h2>
              {resume.certifications.map((cert: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <p className="font-bold text-sm" style={{ color: '#1C1C1C' }}>{cert.name}</p>
                  <p className="text-xs" style={{ color: '#1C1C1C' }}>{cert.issuer} {cert.date && `(${cert.date})`}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {resume.projects && resume.projects.length > 0 && (
        <div>
          <h2 className="text-base font-bold mb-4 uppercase pb-1" style={{ color: '#00C49A', borderBottom: '2px solid #00C49A' }}>Notable Projects</h2>
          {resume.projects.map((project: any, idx: number) => (
            <div key={idx} className="mb-4 p-4 rounded-lg" style={{ backgroundColor: '#F0FDF4' }}>
              <h3 className="font-bold text-base mb-2" style={{ color: '#1C1C1C' }}>{project.name}</h3>
              <p className="text-sm leading-relaxed mb-2" style={{ color: '#1C1C1C' }}>{project.description}</p>
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-xs font-medium" style={{ color: '#00C49A' }}>Stack: {project.technologies.join(", ")}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Template Preview Component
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
    case "professional":
      return <ProfessionalTemplate resume={resume} />;
    case "minimal":
      return <MinimalTemplate resume={resume} />;
    case "corporate":
      return <CorporateTemplate resume={resume} />;
    case "tech":
      return <TechTemplate resume={resume} />;
    case "creative":
      return <CreativeTemplate resume={resume} />;
    case "executive":
      return <ExecutiveTemplate resume={resume} />;
    default:
      return <ClassicTemplate resume={resume} />;
  }
}

// Template Selector
interface TemplateSelectorProps {
  selectedTemplate: TemplateType;
  onSelectTemplate: (template: TemplateType) => void;
  isPremium?: boolean;
}

export function TemplateSelector({ selectedTemplate, onSelectTemplate, isPremium = false }: TemplateSelectorProps) {
  const allTemplates = [
    { id: "classic" as TemplateType, name: "Classic", desc: "Single-column, ATS-friendly" },
    { id: "modern" as TemplateType, name: "Modern", desc: "Two-column with accent" },
    { id: "professional" as TemplateType, name: "Professional", desc: "Professional business format" },
    { id: "minimal" as TemplateType, name: "Minimal", desc: "Clean and simple design" },
    { id: "corporate" as TemplateType, name: "Corporate", desc: "Traditional business layout" },
    { id: "tech" as TemplateType, name: "Tech", desc: "Modern design for tech roles" },
    { id: "creative" as TemplateType, name: "Creative", desc: "Balanced design for creatives" },
    { id: "executive" as TemplateType, name: "Executive", desc: "Elite executive-level design" },
  ];

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-text mb-4 font-heading">Choose a Template</h3>
      
      <div>
        <h4 className="text-sm font-medium text-gray-600 mb-3">All Templates - 100% Free</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template.id)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                selectedTemplate === template.id
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div className="font-semibold text-base text-text mb-1">{template.name}</div>
              <div className="text-sm text-secondary">{template.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

