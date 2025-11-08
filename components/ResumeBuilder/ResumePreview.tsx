"use client";

import { Resume } from "@/lib/types";
import { TemplatePreview, TemplateType } from "./ResumeTemplates";
import { Button } from "@/components/ui/Button";
import { useRef } from "react";

interface ResumePreviewProps {
  resume: Resume;
  template?: TemplateType;
}

export function ResumePreview({ resume, template = "classic" }: ResumePreviewProps) {
  const resumeRef = useRef<HTMLDivElement>(null);

  const downloadPDF = async () => {
    if (!resumeRef.current) return;

    try {
      // Dynamic import to avoid SSR issues
      const html2pdf = (await import("html2pdf.js")).default;
      const element = resumeRef.current;
      const opt: any = {
        margin: [0.5, 0.5, 0.5, 0.5] as [number, number, number, number],
        filename: `${resume.name || "resume"}-${Date.now()}.pdf`,
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      };

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("Error generating PDF:", error);
      // Fallback to jsPDF if html2pdf fails
      generateFallbackPDF();
    }
  };

  const generateFallbackPDF = () => {
    const jsPDF = require("jspdf");
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;

    // Header
    doc.setFontSize(24);
    doc.setTextColor(30, 41, 59);
    doc.text(resume.name || "Resume", margin, 30);
    
    doc.setFontSize(12);
    doc.setTextColor(30, 41, 59);
    if (resume.email) doc.text(resume.email, margin, 40);
    if (resume.phone) doc.text(resume.phone, margin, 45);

    let yPos = 55;

    // Summary
    if (resume.summary) {
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Professional Summary", margin, yPos);
      yPos += 8;
      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      const summaryLines = doc.splitTextToSize(resume.summary, pageWidth - 2 * margin);
      doc.text(summaryLines, margin, yPos);
      yPos += summaryLines.length * 5 + 5;
    }

    // Skills
    if (resume.skills && resume.skills.length > 0) {
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Skills", margin, yPos);
      yPos += 8;
      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      doc.text(resume.skills.join(" | "), margin, yPos);
      yPos += 10;
    }

    // Experience
    if (resume.experience && resume.experience.length > 0) {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Professional Experience", margin, yPos);
      yPos += 8;
      doc.setFontSize(11);
      resume.experience.forEach((exp) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }
        doc.setFontSize(12);
        doc.setFont(undefined, "bold");
        doc.text(`${exp.title} - ${exp.company}`, margin, yPos);
        yPos += 6;
        doc.setFontSize(10);
        doc.setFont(undefined, "normal");
        doc.text(exp.duration, margin, yPos);
        yPos += 6;
        const descLines = doc.splitTextToSize(exp.description, pageWidth - 2 * margin);
        doc.text(descLines, margin, yPos);
        yPos += descLines.length * 5 + 5;
      });
    }

    // Education
    if (resume.education && resume.education.length > 0) {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Education", margin, yPos);
      yPos += 8;
      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      resume.education.forEach((edu) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(`${edu.degree} - ${edu.institution} (${edu.year})`, margin, yPos);
        yPos += 7;
      });
    }

    // Certifications
    if (resume.certifications && resume.certifications.length > 0) {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Certifications", margin, yPos);
      yPos += 8;
      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      resume.certifications.forEach((cert) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(`${cert.name} - ${cert.issuer}${cert.date ? ` (${cert.date})` : ""}`, margin, yPos);
        yPos += 7;
      });
    }

    // Projects
    if (resume.projects && resume.projects.length > 0) {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Projects", margin, yPos);
      yPos += 8;
      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      resume.projects.forEach((project) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }
        doc.setFontSize(12);
        doc.setFont(undefined, "bold");
        doc.text(project.name, margin, yPos);
        yPos += 6;
        doc.setFontSize(10);
        doc.setFont(undefined, "normal");
        const descLines = doc.splitTextToSize(project.description, pageWidth - 2 * margin);
        doc.text(descLines, margin, yPos);
        yPos += descLines.length * 5 + 3;
        if (project.technologies && project.technologies.length > 0) {
          doc.text(`Technologies: ${project.technologies.join(", ")}`, margin, yPos);
          yPos += 5;
        }
        yPos += 5;
      });
    }

    doc.save(`${resume.name || "resume"}-${Date.now()}.pdf`);
  };

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200/50 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-semibold text-text">Preview</h2>
        <Button onClick={downloadPDF} className="font-medium">
          Download PDF
        </Button>
      </div>

      <div className="overflow-auto bg-gray-50 rounded-xl p-4">
        <div ref={resumeRef} className="bg-white shadow-sm">
          <TemplatePreview resume={resume} template={template} />
        </div>
      </div>
    </div>
  );
}
