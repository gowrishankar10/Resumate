"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Resume } from "@/lib/types";
import { ResumeForm } from "@/components/ResumeBuilder/ResumeForm";
import { ResumePreview } from "@/components/ResumeBuilder/ResumePreview";
import { TemplateSelector, TemplateType } from "@/components/ResumeBuilder/ResumeTemplates";
import { resumeAPI } from "@/lib/api";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/Button";

export default function EditResumePage() {
  const params = useParams();
  const router = useRouter();
  const [resume, setResume] = useState<Resume | null>(null);
  const [showPreview, setShowPreview] = useState(true);
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>(
    (resume?.template as TemplateType) || "classic"
  );

  useEffect(() => {
    resumeAPI
      .getOne(params.id as string)
      .then((res) => {
        setResume(res.data.resume);
        if (res.data.resume.template) {
          setSelectedTemplate(res.data.resume.template as TemplateType);
        }
      })
      .catch(() => {
        toast.error("Resume not found");
        router.push("/dashboard/resume");
      })
      .finally(() => setLoading(false));
  }, [params.id, router]);

  const handleSave = async (data: Resume) => {
    setLoading(true);
    try {
      const res = await resumeAPI.update(params.id as string, data);
      setResume(res.data.resume);
      toast.success("Resume updated successfully!");
      setShowPreview(true);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update resume");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this resume?")) return;

    try {
      await resumeAPI.delete(params.id as string);
      toast.success("Resume deleted successfully!");
      router.push("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete resume");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!resume) {
    return <div>Resume not found</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Edit Resume</h1>
          <p className="text-gray-600">{resume.name}</p>
        </div>
        <Button onClick={handleDelete} variant="outline">
          Delete Resume
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setShowPreview(false)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            !showPreview
              ? "bg-primary text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          Edit
        </button>
        <button
          onClick={() => setShowPreview(true)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            showPreview
              ? "bg-primary text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          Preview
        </button>
      </div>

      {/* Template Selector */}
      {showPreview && resume && (
        <div className="mb-6">
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelectTemplate={setSelectedTemplate}
          />
        </div>
      )}

      {showPreview ? (
        <ResumePreview resume={resume} template={selectedTemplate} />
      ) : (
        <ResumeForm
          resume={resume}
          onSave={handleSave}
          onCancel={() => setShowPreview(true)}
        />
      )}
    </div>
  );
}

