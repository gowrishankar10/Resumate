"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { X, CheckCircle2 } from "lucide-react";

interface StepByStepFormProps {
  formData: any;
  onUpdate: (field: string, value: any) => void;
  onSave: (data: any, status?: "draft" | "published") => void;
  onClose: () => void;
  isOpen: boolean;
}

interface FormField {
  key: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  placeholder?: string;
  required?: boolean;
  section?: string;
  helperText?: string;
  example?: string;
  minLength?: number;
  maxLength?: number;
}

// Flattened list - one field at a time with enhanced guidance
const allFields: FormField[] = [
         { 
           key: "name", 
           label: "What's your full name?", 
           type: "text", 
           placeholder: "e.g., Gowrish", 
           required: true, 
           section: "Personal Info",
           helperText: "Enter your full legal name as it should appear on your resume",
           minLength: 2
         },
         { 
           key: "email", 
           label: "What's your email address?", 
           type: "email", 
           placeholder: "e.g., gowrish@example.com", 
           required: true, 
           section: "Personal Info",
           helperText: "Use a professional email address",
           example: "gowrish@example.com"
         },
  { 
    key: "phone", 
    label: "What's your phone number? (Optional but recommended)", 
    type: "tel", 
    placeholder: "e.g., +1 (555) 123-4567", 
    section: "Personal Info",
    helperText: "Include country code for international applications",
    example: "+1 (555) 123-4567"
  },
  { 
    key: "title", 
    label: "What's your professional title?", 
    type: "text", 
    placeholder: "e.g., Senior Software Engineer", 
    section: "Personal Info",
    helperText: "Your current or desired job title",
    example: "Software Engineer, Product Manager, Data Scientist"
  },
  { 
    key: "summary", 
    label: "Professional Summary", 
    type: "textarea", 
    placeholder: "Write 3-4 sentences highlighting your experience, key skills, and career goals...", 
    required: true, 
    section: "Summary",
    helperText: "Write a compelling summary (100-200 words) that highlights your experience and value",
    example: "Results-driven Software Engineer with 5+ years of experience in full-stack development. Expert in React, Node.js, and cloud technologies. Led development of scalable applications serving 100K+ users. Passionate about clean code and agile methodologies.",
    minLength: 50,
    maxLength: 500
  },
  { 
    key: "skills", 
    label: "What are your key skills?", 
    type: "text", 
    placeholder: "e.g., JavaScript, React, Node.js, Python, SQL, AWS", 
    required: true, 
    section: "Skills",
    helperText: "List 5-10 relevant skills separated by commas. Include technical and soft skills.",
    example: "JavaScript, React, Node.js, Python, SQL, AWS, Git, Agile, Team Leadership"
  },
  { 
    key: "experience", 
    label: "Work Experience", 
    type: "textarea", 
    placeholder: "For each job, include:\nCompany Name | Job Title | Start Date - End Date\nKey achievements and responsibilities...\n\nExample:\nGoogle | Software Engineer | Jan 2020 - Present\n• Developed scalable web applications using React and Node.js\n• Led a team of 3 developers to deliver features 30% faster", 
    required: true, 
    section: "Experience",
    helperText: "List your work experience. Format: Company | Role | Dates (one per line), then describe achievements",
    example: "Company Name | Job Title | Jan 2020 - Present\n• Achievement 1\n• Achievement 2"
  },
  { 
    key: "education", 
    label: "Education", 
    type: "textarea", 
    placeholder: "For each degree, include:\nDegree Name, University Name, Graduation Year\n\nExample:\nBachelor of Science in Computer Science, MIT, 2018\nMaster of Business Administration, Harvard, 2020", 
    required: true, 
    section: "Education",
    helperText: "List your educational qualifications. Include degree, institution, and graduation year",
    example: "Bachelor of Science in Computer Science, Stanford University, 2018"
  },
  { 
    key: "projects", 
    label: "Projects (Optional but recommended)", 
    type: "textarea", 
    placeholder: "Project Name | Technologies Used\nBrief description and impact...\n\nExample:\nE-Commerce Platform | React, Node.js, MongoDB\nBuilt a full-stack e-commerce platform with payment integration, serving 10K+ users", 
    section: "Projects",
    helperText: "Highlight personal or professional projects that showcase your skills",
    example: "Project Name | Tech Stack\nDescription of what you built and the impact"
  },
  { 
    key: "certifications", 
    label: "Certifications (Optional)", 
    type: "textarea", 
    placeholder: "Certification Name | Issuing Organization | Date\n\nExample:\nAWS Certified Solutions Architect | Amazon Web Services | 2023", 
    section: "Certifications",
    helperText: "List relevant professional certifications",
    example: "Certification Name | Issuer | Date"
  },
];

export function StepByStepForm({ formData, onUpdate, onSave, onClose, isOpen }: StepByStepFormProps) {
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [localData, setLocalData] = useState(formData);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setLocalData(formData);
    // Only jump to first empty field when form first opens, not while user is typing
    // This prevents auto-advancing while filling out a field
  }, [formData]);

  // Initialize to first empty required field only on mount
  useEffect(() => {
    if (isOpen) {
      const firstEmpty = allFields.findIndex(
        (field) => field.required && (!formData[field.key] || formData[field.key].toString().trim() === "")
      );
      if (firstEmpty !== -1) {
        setCurrentFieldIndex(firstEmpty);
      }
    }
  }, [isOpen]); // Only run when modal opens/closes

  useEffect(() => {
    // Auto-focus input when field changes and scroll to top of content
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
        // Scroll content area to top when field changes
        const contentArea = document.querySelector('.step-form-content');
        if (contentArea) {
          contentArea.scrollTop = 0;
        }
      }, 100);
    }
  }, [currentFieldIndex, isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const currentField = allFields[currentFieldIndex];
  const totalFields = allFields.length;
  
  const getFieldValue = (key: string): string => {
    if (key === "skills" && Array.isArray(localData[key])) {
      return localData[key].join(", ");
    }
    // For experience, education, projects, certifications - if array, convert to text
    if (["experience", "education", "projects", "certifications"].includes(key)) {
      if (Array.isArray(localData[key]) && localData[key].length > 0) {
        // Convert array back to text for editing
        return localData[key].map((item: any) => {
          if (key === "experience") {
            return `${item.company || ""} - ${item.role || ""} - ${item.description || ""}`;
          } else if (key === "education") {
            return `${item.degree || ""}, ${item.school || ""}, ${item.year || ""}`;
          } else if (key === "projects") {
            return `${item.name || ""}: ${item.one_liner || item.description || ""}`;
          } else if (key === "certifications") {
            return `${item.name || ""} - ${item.issuer || ""} - ${item.date || ""}`;
          }
          return JSON.stringify(item);
        }).join("\n");
      }
      // If it's already a string, return it
      if (typeof localData[key] === "string") {
        return localData[key];
      }
      return "";
    }
    return localData[key] || "";
  };

  const completedFields = allFields.filter((field) => {
    const value = getFieldValue(field.key);
    if (field.required) {
      // For required fields, check if they meet minimum requirements
      if (field.minLength) {
        return value.trim().length >= field.minLength;
      }
      return value.trim() !== "";
    }
    // Optional fields count as completed if they have any value
    return value.trim() !== "";
  }).length;
  
  // Calculate progress - ensure it never exceeds 100%
  const progress = Math.min(100, Math.round((completedFields / totalFields) * 100));
  
  // Show 100% when all required fields are completed
  const allRequiredCompleted = allFields.filter(f => f.required).every((field) => {
    const value = getFieldValue(field.key);
    if (field.minLength) {
      return value.trim().length >= field.minLength;
    }
    return value.trim() !== "";
  });
  
  const displayProgress = allRequiredCompleted ? 100 : progress;

  const handleFieldChange = (value: string) => {
    let processedValue: any = value;
    
    // Process skills field - convert comma-separated to array
    if (currentField.key === "skills") {
      processedValue = value.split(",").map((s) => s.trim()).filter(Boolean);
    }
    // For experience, education, projects, certifications - store as text for now
    // Will be converted to array format when saving
    else if (["experience", "education", "projects", "certifications"].includes(currentField.key)) {
      // Store as text string - will be parsed when saving
      processedValue = value;
    }
    
    const updated = { ...localData, [currentField.key]: processedValue };
    setLocalData(updated);
    onUpdate(currentField.key, processedValue);
  };

  // Enhanced parsing functions
  const parseDate = (dateStr: string): string => {
    if (!dateStr) return "";
    // Extract year (4 digits)
    const yearMatch = dateStr.match(/\b(19|20)\d{2}\b/);
    if (yearMatch) return yearMatch[0];
    
    // Extract month-year format (Jan 2020, January 2020, 01/2020)
    const monthYearMatch = dateStr.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}/i);
    if (monthYearMatch) return monthYearMatch[0];
    
    // Extract MM/YYYY or YYYY-MM
    const slashMatch = dateStr.match(/\d{1,2}\/\d{4}|\d{4}-\d{1,2}/);
    if (slashMatch) return slashMatch[0];
    
    return dateStr.trim();
  };

  const extractYear = (text: string): string => {
    const yearMatch = text.match(/\b(19|20)\d{2}\b/);
    return yearMatch ? yearMatch[0] : "";
  };

  const convertTextToArray = (text: string, fieldType: string): any[] => {
    if (!text || !text.trim()) return [];
    
    // Remove example text patterns
    const cleanedText = text
      .replace(/Example:.*/gi, "")
      .replace(/For each.*include:/gi, "")
      .replace(/^\s*[-•]\s*/gm, "") // Remove bullet points at start
      .trim();
    
    if (!cleanedText) return [];
    
    // Split by double newlines or lines that look like new entries
    const blocks = cleanedText.split(/\n\s*\n|\n(?=[A-Z][^|]*\|)/).filter(block => block.trim());
    
    if (fieldType === "experience") {
      const experiences: any[] = [];
      let currentExp: any = null;
      const lines = cleanedText.split(/\n/).filter(line => line.trim());
      
      for (const line of lines) {
        const trimmedLine = line.trim();
        
        // Skip example lines
        if (trimmedLine.includes("Example:") || trimmedLine.includes("For each")) continue;
        
        // Check if line contains company/role/date pattern (has | separator or date pattern)
        if (trimmedLine.includes("|") || /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}/i.test(trimmedLine) || /\b(19|20)\d{2}\b/.test(trimmedLine)) {
          // This is a new experience entry
          if (currentExp && currentExp.description) {
            experiences.push(currentExp);
          }
          
          // Parse: Company | Role | Start - End
          if (trimmedLine.includes("|")) {
            const parts = trimmedLine.split("|").map(p => p.trim());
            const datePart = parts[2] || parts[1] || "";
            const dateRange = datePart.match(/(.+?)\s*[-–]\s*(.+)/);
            
            currentExp = {
              company: parts[0] || "",
              role: parts[1] || "",
              start: dateRange ? parseDate(dateRange[1]) : parseDate(datePart),
              end: dateRange ? (dateRange[2].toLowerCase().includes("present") ? "Present" : parseDate(dateRange[2])) : "",
              description: "",
            };
          } else {
            // Try to extract company, role, dates from text
            const dateMatch = trimmedLine.match(/(.+?)\s*[-–]\s*(Present|\d{4}|[A-Za-z]+\s+\d{4})/i);
            if (dateMatch) {
              const beforeDate = dateMatch[1].trim();
              const companyRole = beforeDate.split(/\s+at\s+|\s+-\s+/i);
              currentExp = {
                company: companyRole[1] || companyRole[0] || "",
                role: companyRole[0] || "",
                start: parseDate(trimmedLine),
                end: dateMatch[2].toLowerCase().includes("present") ? "Present" : parseDate(dateMatch[2]),
                description: "",
              };
            } else {
              currentExp = {
                company: trimmedLine,
                role: "",
                start: parseDate(trimmedLine),
                end: "",
                description: "",
              };
            }
          }
        } else if (trimmedLine.startsWith("•") || trimmedLine.startsWith("-")) {
          // This is a bullet point/achievement
          if (currentExp) {
            currentExp.description += (currentExp.description ? "\n" : "") + trimmedLine.replace(/^[•\-]\s*/, "");
          }
        } else if (currentExp) {
          // Continuation of description
          currentExp.description += (currentExp.description ? "\n" : "") + trimmedLine;
        } else {
          // First line without structure - create new entry
          currentExp = {
            company: "",
            role: "",
            start: "",
            end: "",
            description: trimmedLine,
          };
        }
      }
      
      // Add last experience
      if (currentExp && (currentExp.company || currentExp.role || currentExp.description)) {
        experiences.push(currentExp);
      }
      
      return experiences.length > 0 ? experiences : [{
        company: "",
        role: "",
        start: "",
        end: "",
        description: cleanedText,
      }];
      
    } else if (fieldType === "education") {
      const educations: any[] = [];
      const lines = cleanedText.split(/\n/).filter(line => line.trim());
      
      for (const line of lines) {
        const trimmedLine = line.trim();
        
        // Skip example lines
        if (trimmedLine.includes("Example:") || trimmedLine.includes("For each")) continue;
        
        // Parse: Degree, University, Year
        if (trimmedLine.includes(",")) {
          const parts = trimmedLine.split(",").map(p => p.trim());
          const year = extractYear(trimmedLine);
          
          educations.push({
            degree: parts[0] || "",
            school: parts.slice(1, -1).join(", ") || parts[1] || "",
            year: year || parts[parts.length - 1] || "",
            gpa: "",
          });
        } else {
          // Try to extract degree, school, year from unstructured text
          const year = extractYear(trimmedLine);
          const withoutYear = trimmedLine.replace(/\b(19|20)\d{2}\b/, "").trim();
          
          // Try to find common patterns
          const degreeMatch = withoutYear.match(/(Bachelor|Master|PhD|Doctorate|Associate|Diploma|Certificate).+?(?:in|of)?\s*([^,]+)/i);
          
          educations.push({
            degree: degreeMatch ? degreeMatch[0] : withoutYear,
            school: withoutYear.replace(degreeMatch ? degreeMatch[0] : "", "").replace(/^,\s*/, "").trim(),
            year: year,
            gpa: "",
          });
        }
      }
      
      return educations.length > 0 ? educations : [{
        degree: cleanedText,
        school: "",
        year: extractYear(cleanedText),
        gpa: "",
      }];
      
    } else if (fieldType === "projects") {
      const projects: any[] = [];
      const lines = cleanedText.split(/\n/).filter(line => line.trim());
      
      let currentProject: any = null;
      
      for (const line of lines) {
        const trimmedLine = line.trim();
        
        // Skip example lines
        if (trimmedLine.includes("Example:") || trimmedLine.includes("Project Name")) continue;
        
        // Check if line contains | separator (Project Name | Tech Stack)
        if (trimmedLine.includes("|")) {
          if (currentProject) projects.push(currentProject);
          
          const parts = trimmedLine.split("|").map(p => p.trim());
          currentProject = {
            name: parts[0] || "",
            one_liner: parts[1] || "",
            technologies: parts[1] ? parts[1].split(",").map(t => t.trim()) : [],
            impact: "",
          };
        } else if (currentProject) {
          // Continuation of project description
          currentProject.impact += (currentProject.impact ? " " : "") + trimmedLine;
          if (!currentProject.one_liner && trimmedLine.length > 20) {
            currentProject.one_liner = trimmedLine;
          }
        } else {
          // New project without separator
          if (currentProject) projects.push(currentProject);
          currentProject = {
            name: trimmedLine.split(":")[0] || trimmedLine,
            one_liner: trimmedLine,
            technologies: [],
            impact: "",
          };
        }
      }
      
      if (currentProject) projects.push(currentProject);
      
      return projects.length > 0 ? projects : [{
        name: cleanedText.split(":")[0] || cleanedText,
        one_liner: cleanedText,
        technologies: [],
        impact: "",
      }];
      
    } else if (fieldType === "certifications") {
      const certifications: any[] = [];
      const lines = cleanedText.split(/\n/).filter(line => line.trim());
      
      for (const line of lines) {
        const trimmedLine = line.trim();
        
        // Skip example lines
        if (trimmedLine.includes("Example:") || trimmedLine.includes("Certification Name")) continue;
        
        // Parse: Name | Issuer | Date
        if (trimmedLine.includes("|")) {
          const parts = trimmedLine.split("|").map(p => p.trim());
          const date = parseDate(parts[2] || parts[1] || "");
          
          certifications.push({
            name: parts[0] || "",
            issuer: parts[1] || parts[2] || "",
            date: date || parts[parts.length - 1] || "",
          });
        } else {
          // Try to extract from unstructured text
          const date = parseDate(trimmedLine);
          const withoutDate = trimmedLine.replace(/\b(19|20)\d{2}\b|[A-Za-z]+\s+\d{4}/, "").trim();
          
          certifications.push({
            name: withoutDate.split(" by ")[0] || withoutDate,
            issuer: withoutDate.includes(" by ") ? withoutDate.split(" by ")[1] : "",
            date: date,
          });
        }
      }
      
      return certifications.length > 0 ? certifications : [{
        name: cleanedText,
        issuer: "",
        date: parseDate(cleanedText),
      }];
    }
    
    return [];
  };

  const prepareDataForSave = (data: any) => {
    const prepared = { ...data };
    
    // Convert text fields to arrays
    if (typeof prepared.experience === "string") {
      if (prepared.experience.trim()) {
        prepared.experience = convertTextToArray(prepared.experience, "experience");
      } else {
        prepared.experience = [];
      }
    }
    if (typeof prepared.education === "string") {
      if (prepared.education.trim()) {
        prepared.education = convertTextToArray(prepared.education, "education");
      } else {
        prepared.education = [];
      }
    }
    if (typeof prepared.projects === "string") {
      if (prepared.projects.trim()) {
        prepared.projects = convertTextToArray(prepared.projects, "projects");
      } else {
        prepared.projects = [];
      }
    }
    if (typeof prepared.certifications === "string") {
      if (prepared.certifications.trim()) {
        prepared.certifications = convertTextToArray(prepared.certifications, "certifications");
      } else {
        prepared.certifications = [];
      }
    }
    
    // Ensure arrays exist and are valid
    if (!Array.isArray(prepared.experience)) prepared.experience = [];
    if (!Array.isArray(prepared.education)) prepared.education = [];
    if (!Array.isArray(prepared.projects)) prepared.projects = [];
    if (!Array.isArray(prepared.certifications)) prepared.certifications = [];
    if (!Array.isArray(prepared.skills)) prepared.skills = [];
    
    // Ensure all array items are objects (not strings or null)
    prepared.experience = prepared.experience.filter((item: any) => item && typeof item === 'object');
    prepared.education = prepared.education.filter((item: any) => item && typeof item === 'object');
    prepared.projects = prepared.projects.filter((item: any) => item && typeof item === 'object');
    prepared.certifications = prepared.certifications.filter((item: any) => item && typeof item === 'object');
    
    return prepared;
  };

  const handleNext = () => {
    if (currentFieldIndex < totalFields - 1) {
      setCurrentFieldIndex(currentFieldIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentFieldIndex > 0) {
      setCurrentFieldIndex(currentFieldIndex - 1);
    }
  };

  if (!isOpen) return null;

  const currentValue = getFieldValue(currentField.key);
  const isCompleted = currentValue.trim() !== "";
  const isValid = currentField.required 
    ? isCompleted && 
      (!currentField.minLength || currentValue.length >= currentField.minLength) &&
      (!currentField.maxLength || currentValue.length <= currentField.maxLength)
    : true;
  
  // Character count for summary
  const charCount = currentValue.length;
  const showCharCount = currentField.key === "summary" && currentField.maxLength;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Only advance on Enter key press, not on every keystroke
    // Make sure we're not preventing other keys from working
    if (e.key === "Enter" && currentField.type !== "textarea") {
      e.preventDefault();
      e.stopPropagation();
      const value = (e.target as HTMLInputElement).value.trim();
      if (value) {
        // Only advance if field has content and user explicitly pressed Enter
        handleNext();
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto" onClick={(e) => {
        // Close on backdrop click
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden my-auto flex flex-col max-h-[95vh]"
        >
          {/* Header with Progress - Fixed */}
          <div className="p-6 border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">{currentField.label}</h2>
                  {currentField.required && (
                    <span className="text-red-500 text-lg">*</span>
                  )}
                </div>
                {currentField.section && (
                  <p className="text-sm text-gray-500 mt-1">{currentField.section}</p>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">
                  Question {currentFieldIndex + 1} of {totalFields}
                </span>
                <span className="text-sm font-semibold text-primary">{displayProgress}%</span>
                {displayProgress === 100 && (
                  <span className="text-xs text-green-600 font-semibold ml-2">✓ Complete!</span>
                )}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 relative overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${displayProgress}%` }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    displayProgress === 100 ? 'bg-green-500' : 'bg-primary'
                  }`}
                />
                {displayProgress === 100 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-white/30"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Single Input Field - Scrollable */}
          <div className="step-form-content p-8 overflow-y-auto flex-1 min-h-0" style={{ maxHeight: 'calc(95vh - 200px)' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentFieldIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {currentField.type === "textarea" ? (
                  <textarea
                    ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                    value={currentValue}
                    onChange={(e) => handleFieldChange(e.target.value)}
                    placeholder={currentField.placeholder}
                    rows={8}
                    className={`w-full px-6 py-4 text-lg rounded-xl border-2 resize-none focus:outline-none focus:ring-2 ${
                      currentField.required && !isValid && currentValue.trim() !== ""
                        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                        : isValid && currentValue.trim() !== ""
                        ? "border-green-300 focus:ring-primary focus:border-primary"
                        : "border-gray-300 focus:ring-primary focus:border-primary"
                    }`}
                    autoFocus
                  />
                ) : (
                  <input
                    ref={inputRef as React.RefObject<HTMLInputElement>}
                    type={currentField.type}
                    value={currentValue}
                    onChange={(e) => handleFieldChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={currentField.placeholder}
                    className={`w-full px-6 py-4 text-lg rounded-xl border-2 focus:outline-none focus:ring-2 ${
                      currentField.required && !isValid && currentValue.trim() !== ""
                        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                        : isValid && currentValue.trim() !== ""
                        ? "border-green-300 focus:ring-primary focus:border-primary"
                        : "border-gray-300 focus:ring-primary focus:border-primary"
                    }`}
                    autoFocus
                  />
                )}

                {/* Character count for summary */}
                {showCharCount && (
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">
                      {charCount < (currentField.minLength || 0) 
                        ? `Minimum ${currentField.minLength} characters (${charCount}/${currentField.minLength})`
                        : `${charCount}/${currentField.maxLength} characters`
                      }
                    </p>
                    {charCount > (currentField.maxLength || Infinity) && (
                      <p className="text-xs text-red-500">Too long! Please shorten your summary.</p>
                    )}
                  </div>
                )}

                {/* Enhanced Helper text */}
                {currentField.helperText && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800 font-medium mb-2">💡 {currentField.helperText}</p>
                    {currentField.example && (
                      <div className="mt-2 p-3 bg-white rounded border border-blue-200">
                        <p className="text-xs text-blue-600 font-semibold mb-1">Example:</p>
                        <p className="text-xs text-gray-700 whitespace-pre-line font-mono">{currentField.example}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Validation message */}
                {currentField.required && !isValid && currentValue.trim() !== "" && (
                  <p className="text-sm text-red-500">
                    {currentField.minLength && charCount < currentField.minLength
                      ? `Please enter at least ${currentField.minLength} characters`
                      : "Please fill in this required field"}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer - Navigation - Fixed */}
          <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-between gap-4 flex-shrink-0">
            <Button
              variant="ghost"
              size="md"
              onClick={handlePrevious}
              disabled={currentFieldIndex === 0}
              className="min-w-[120px]"
            >
              <span className="whitespace-nowrap">← Previous</span>
            </Button>

            <div className="flex-1 text-center">
              <div className="text-sm text-gray-600">
                {displayProgress === 100 ? (
                  <span className="text-green-600 font-semibold">✓ All fields completed!</span>
                ) : (
                  <span>{completedFields} of {totalFields} completed</span>
                )}
              </div>
            </div>
              
            {currentFieldIndex < totalFields - 1 ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  if (isValid || !currentField.required) {
                    handleNext();
                  }
                }}
                disabled={currentField.required && !isValid}
                className="min-w-[120px]"
              >
                <span className="whitespace-nowrap">Next →</span>
              </Button>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => {
                      const prepared = prepareDataForSave(localData);
                      onSave(prepared, "draft");
                      onClose();
                    }}
                    disabled={!localData.name || !localData.email || !localData.summary || !localData.skills || !localData.experience || !localData.education}
                    className="flex-1 sm:flex-none sm:min-w-[160px]"
                  >
                    <span className="whitespace-nowrap">Save Draft</span>
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      const prepared = prepareDataForSave(localData);
                      onSave(prepared, "published");
                      onClose();
                    }}
                    disabled={!localData.name || !localData.email || !localData.summary || !localData.skills || !localData.experience || !localData.education}
                    className="flex-1 sm:flex-none sm:min-w-[160px]"
                  >
                    <span className="whitespace-nowrap">Save & Publish</span>
                  </Button>
                </div>
              )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

