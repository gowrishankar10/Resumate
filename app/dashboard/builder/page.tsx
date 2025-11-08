"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { ResumeBuilderForm } from "@/components/ResumeBuilder/ResumeBuilderForm";
import { StepByStepForm } from "@/components/ResumeBuilder/StepByStepForm";
import { TemplatePreview, TemplateSelector, TemplateType } from "@/components/ResumeBuilder/ResumeTemplatesV2";
import { ColorPicker } from "@/components/ResumeBuilder/ColorPicker";
import { Button } from "@/components/ui/Button";
import { AutoSaveIndicator } from "@/components/AutoSaveIndicator";
import { ConfettiCelebration } from "@/components/ConfettiCelebration";
import { ProgressRing } from "@/components/ProgressRing";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { toast } from "react-toastify";
import { LogoLoading } from "@/components/LogoLoading";

function ResumeBuilderContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [resumeData, setResumeData] = useState<any>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("classic");
  const [primaryColor, setPrimaryColor] = useState<string>("#00C49A");
  const [accentColor, setAccentColor] = useState<string>("#4AE3B5");
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [lastSaved, setLastSaved] = useState<Date | undefined>();
  const [showConfetti, setShowConfetti] = useState(false);
  const [completionProgress, setCompletionProgress] = useState(0);
  const [showStepForm, setShowStepForm] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  // Load resume if ID is in URL
  useEffect(() => {
    try {
      const resumeId = searchParams?.get("resume");
      if (resumeId && status === "authenticated") {
        loadResume(resumeId);
      } else if (status === "authenticated" || status === "unauthenticated") {
        setLoading(false);
      }
    } catch (error) {
      console.error("Error reading search params:", error);
      setLoading(false);
    }
  }, [searchParams, status]);

  const loadResume = async (id: string) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/resume/${id}`);
      if (res.ok) {
        const data = await res.json();
        setResumeData(data.resume);
        setSelectedTemplate((data.resume.template as TemplateType) || "classic");
        setPrimaryColor(data.resume.primaryColor || "#00C49A");
        setAccentColor(data.resume.accentColor || "#4AE3B5");
        
        // Calculate initial completion progress
        const fields = ['name', 'email', 'title', 'summary', 'skills', 'experience', 'education'];
        const filledFields = fields.filter(field => {
          if (field === 'skills') return data.resume.skills?.length > 0;
          if (field === 'experience') return data.resume.experience?.length > 0;
          if (field === 'education') return data.resume.education?.length > 0;
          return data.resume[field];
        }).length;
        setCompletionProgress(Math.round((filledFields / fields.length) * 100));
      } else {
        const errorData = await res.json().catch(() => ({}));
        console.error("Failed to load resume:", errorData);
        toast.error(errorData.error || "Failed to load resume");
      }
    } catch (error: any) {
      console.error("Error loading resume:", error);
      toast.error("Failed to load resume");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <LogoLoading size="lg" text="Loading resume builder..." />
      </div>
    );
  }

  if (!session) return null;

  const handleSave = async (data: any, status: "draft" | "published" = "draft", showToast = true) => {
    setSaving(true);
    setSaveStatus("saving");
    try {
        // All templates are free now
        const method = resumeData?._id || resumeData?.id ? "PUT" : "POST";
        const resumeId = resumeData?._id || resumeData?.id;
        const url = resumeId ? `/api/resume/${resumeId}` : "/api/resume";
        
        // Ensure all array fields are arrays
        const sanitizedData = {
          ...data,
          skills: Array.isArray(data.skills) ? data.skills : (data.skills ? [data.skills] : []),
          experience: Array.isArray(data.experience) ? data.experience : [],
          education: Array.isArray(data.education) ? data.education : [],
          projects: Array.isArray(data.projects) ? data.projects : [],
          certifications: Array.isArray(data.certifications) ? data.certifications : [],
        };
        
        const payload = {
          ...sanitizedData,
          template: selectedTemplate,
          isPremiumTemplate: false, // All templates are free
          status: status || "draft",
          primaryColor: primaryColor,
          accentColor: accentColor,
        };
        
        console.log("Saving resume with data:", JSON.stringify(payload, null, 2));
        
        const res = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

      if (!res.ok) {
        let errorData;
        try {
          const text = await res.text();
          console.error("Error response text:", text);
          errorData = text ? JSON.parse(text) : { error: "Unknown error" };
        } catch (parseError) {
          console.error("Failed to parse error response:", parseError);
          errorData = { error: `Server error (${res.status}): ${res.statusText}` };
        }
        console.error("Save error response:", errorData);
        const errorMessage = errorData.error || errorData.message || errorData.details || `Failed to save (${res.status})`;
        throw new Error(errorMessage);
      }

      const result = await res.json();
      setResumeData(result.resume);
      setSaveStatus("saved");
      setLastSaved(new Date());
      
      // Calculate completion progress
      const fields = ['name', 'email', 'title', 'summary', 'skills', 'experience', 'education'];
      const filledFields = fields.filter(field => {
        if (field === 'skills') return result.resume.skills?.length > 0;
        if (field === 'experience') return result.resume.experience?.length > 0;
        if (field === 'education') return result.resume.education?.length > 0;
        return result.resume[field];
      }).length;
      const progress = Math.round((filledFields / fields.length) * 100);
      setCompletionProgress(progress);
      
      if (status === "published") {
        setShowConfetti(true);
      }
      
      if (showToast) {
        toast.success(status === "published" ? "Resume published successfully! 🎉" : "Resume saved as draft!");
      }
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSaveStatus("idle");
      }, 3000);
    } catch (error: any) {
      console.error("Error saving resume:", error);
      setSaveStatus("error");
      if (showToast) {
        const errorMessage = error.message || error.toString() || "Failed to save resume";
        toast.error(errorMessage);
        console.error("Full error:", error);
      }
      setTimeout(() => {
        setSaveStatus("idle");
      }, 3000);
    } finally {
      setSaving(false);
    }
  };

  // Auto-save functionality - Note: This will be triggered when ResumeBuilderForm calls onSave
  // The actual auto-save is handled in ResumeBuilderForm component

  const downloadPDF = async () => {
    if (!resumeRef.current) return;

    try {
      const html2pdfLib = (await import("html2pdf.js")).default;
      const element = resumeRef.current;
      const opt: any = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `${resumeData?.name || "resume"}-${Date.now()}.pdf`,
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
      };

      await html2pdfLib().set(opt).from(element).save();
      toast.success("PDF downloaded successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF");
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <KeyboardShortcuts />
      <ConfettiCelebration show={showConfetti} onComplete={() => setShowConfetti(false)} />
      <AutoSaveIndicator status={saveStatus} lastSaved={lastSaved} />
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 font-heading gradient-text">Resume Builder</h1>
              <p className="text-lg text-gray-600">Create your professional resume with ease</p>
            </div>
            {resumeData && (
              <div className="flex items-center gap-4">
                <div className="hidden md:block">
                  <ProgressRing progress={completionProgress} size={60} />
                </div>
                {resumeData.status === "draft" && (
                  <span className="px-3 py-1.5 text-sm font-medium bg-yellow-100 text-yellow-800 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full animate-pulse" />
                    Draft
                  </span>
                )}
                {resumeData.status === "published" && (
                  <span className="px-3 py-1.5 text-sm font-medium bg-green-100 text-green-800 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                    Published
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

              {/* Tabs and Actions - Perfectly Aligned */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
                <div className="flex gap-2 p-1 bg-white rounded-xl border border-gray-200 shadow-sm w-full sm:w-auto">
                  <button
                    onClick={() => setShowPreview(false)}
                    className={`flex-1 sm:flex-none px-6 py-2.5 rounded-lg font-semibold text-sm transition-all whitespace-nowrap ${
                      !showPreview 
                        ? "bg-gradient-to-r from-primary to-blue-600 text-white shadow-md" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span className="whitespace-nowrap">Form</span>
                  </button>
                  <button
                    onClick={() => resumeData && setShowPreview(true)}
                    disabled={!resumeData}
                    className={`flex-1 sm:flex-none px-6 py-2.5 rounded-lg font-semibold text-sm transition-all whitespace-nowrap ${
                      showPreview 
                        ? "bg-gradient-to-r from-primary to-blue-600 text-white shadow-md" 
                        : "text-gray-600 hover:bg-gray-50"
                    } ${!resumeData ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <span className="whitespace-nowrap">Preview</span>
                  </button>
                </div>
                {!showPreview && (
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setShowStepForm(true)}
                    className="w-full sm:w-auto"
                  >
                    <span className="whitespace-nowrap">Step-by-Step Builder</span>
                  </Button>
                )}
              </div>

        {showPreview && resumeData ? (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <TemplateSelector
                selectedTemplate={selectedTemplate}
                onSelectTemplate={setSelectedTemplate}
                isPremium={true} // All templates are free now
              />
              <ColorPicker
                primaryColor={primaryColor}
                accentColor={accentColor}
                onPrimaryColorChange={setPrimaryColor}
                onAccentColorChange={setAccentColor}
              />
            </div>
            
                  <div className="glass rounded-2xl p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                      <h2 className="text-2xl font-semibold font-heading">Preview</h2>
                      <Button 
                        onClick={downloadPDF}
                        variant="primary"
                        size="md"
                        className="w-full sm:w-auto"
                      >
                        <span className="whitespace-nowrap">Download PDF</span>
                      </Button>
                    </div>
              
              <div className="overflow-auto bg-gray-50 rounded-xl p-4">
                <div ref={resumeRef} className="bg-white shadow-sm">
                  <TemplatePreview 
                    key={`${primaryColor}-${accentColor}`}
                    resume={{ ...resumeData, primaryColor, accentColor }} 
                    template={selectedTemplate} 
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <ResumeBuilderForm
              resume={resumeData}
              onSave={(data, status) => {
                const dataWithColors = { ...data, primaryColor, accentColor };
                setResumeData(dataWithColors);
                handleSave(dataWithColors, status);
              }}
            />
            <StepByStepForm
              formData={resumeData || {
                name: "",
                email: "",
                phone: "",
                title: "",
                summary: "",
                skills: [],
                experience: [],
                education: [],
                projects: [],
                certifications: [],
              }}
              onUpdate={(field, value) => {
                const updated = { ...resumeData, [field]: value, primaryColor, accentColor };
                setResumeData(updated);
              }}
              onSave={(data, status) => {
                const dataWithColors = { ...data, primaryColor, accentColor };
                setResumeData(dataWithColors);
                handleSave(dataWithColors, status);
                setShowStepForm(false);
              }}
              onClose={() => setShowStepForm(false)}
              isOpen={showStepForm}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default function ResumeBuilderPage() {
  try {
    return (
      <Suspense 
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
            <LogoLoading size="lg" text="Loading resume builder..." />
          </div>
        }
      >
        <ResumeBuilderContent />
      </Suspense>
    );
  } catch (error) {
    console.error("Error rendering builder page:", error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-red-600">Error loading page. Please refresh.</p>
        </div>
      </div>
    );
  }
}

