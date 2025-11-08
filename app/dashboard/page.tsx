"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ResumeStats } from "@/components/ResumeStats";
import { QuickStats } from "@/components/QuickStats";
import { EmptyState } from "@/components/EmptyState";
import { AchievementBadge } from "@/components/AchievementBadge";
import { ConfettiCelebration } from "@/components/ConfettiCelebration";
import { MotivationalMessage } from "@/components/MotivationalMessage";
import { ProgressRing } from "@/components/ProgressRing";
import { ResumeSearchFilter } from "@/components/ResumeSearchFilter";
import { ResumeCard } from "@/components/ResumeCard";
import { Trophy, Star, FileText } from "lucide-react";
import { toast } from "react-toastify";
import { LoadingSpinner } from "@/components/LoadingSpinner";

export default function DashboardPage() {
  const { data: session } = useSession();
  const [resumes, setResumes] = useState<any[]>([]);
  const [filteredResumes, setFilteredResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [achievement, setAchievement] = useState<any>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [actionTrigger, setActionTrigger] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<{ status?: string; template?: string }>({});

  useEffect(() => {
    fetchResumes();
  }, []);

  useEffect(() => {
    // Check for achievements
    if (resumes.length > 0) {
      const publishedCount = resumes.filter((r) => r.status === "published").length;
      
      if (publishedCount === 1 && resumes.length === 1) {
        setAchievement({
          id: "first-published",
          title: "First Published! 🎉",
          description: "You've published your first resume!",
          icon: Trophy,
          color: "bg-gradient-to-br from-yellow-400 to-orange-500",
          unlocked: true,
        });
        setShowConfetti(true);
        setActionTrigger(prev => prev + 1);
      } else if (publishedCount >= 5) {
        setAchievement({
          id: "pro-builder",
          title: "Pro Builder! ⭐",
          description: "You've published 5+ resumes!",
          icon: Star,
          color: "bg-gradient-to-br from-purple-500 to-pink-500",
          unlocked: true,
        });
        setShowConfetti(true);
        setActionTrigger(prev => prev + 1);
      }
    }
  }, [resumes]);

  const fetchResumes = async () => {
    try {
      const res = await fetch("/api/resume");
      if (res.ok) {
        const data = await res.json();
        setResumes(data.resumes || []);
        setFilteredResumes(data.resumes || []);
        setActionTrigger(prev => prev + 1);
      }
    } catch (error) {
      console.error("Error fetching resumes:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter and search resumes
  useEffect(() => {
    let filtered = [...resumes];

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name?.toLowerCase().includes(query) ||
          r.email?.toLowerCase().includes(query) ||
          r.title?.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (filters.status && filters.status !== "all") {
      filtered = filtered.filter((r) => r.status === filters.status);
    }
    if (filters.template && filters.template !== "all") {
      filtered = filtered.filter((r) => r.template === filters.template);
    }

    setFilteredResumes(filtered);
  }, [resumes, searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilter = (newFilters: { status?: string; template?: string }) => {
    setFilters(newFilters);
  };

  const handleDuplicate = async (id: string) => {
    try {
      const resume = resumes.find((r) => (r.id || r._id) === id);
      if (!resume) return;

      const { id: _, _id: __, createdAt, updatedAt, ...resumeData } = resume;
      const newResume = {
        ...resumeData,
        name: `${resume.name} (Copy)`,
        status: "draft",
      };

      const res = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newResume),
      });

      if (res.ok) {
        toast.success("Resume duplicated successfully!");
        fetchResumes();
      } else {
        throw new Error("Failed to duplicate resume");
      }
    } catch (error: any) {
      console.error("Error duplicating resume:", error);
      toast.error("Failed to duplicate resume");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/resume/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success("Resume deleted successfully!");
        fetchResumes();
      } else {
        throw new Error("Failed to delete resume");
      }
    } catch (error: any) {
      console.error("Error deleting resume:", error);
      toast.error("Failed to delete resume");
    }
  };

  const completionProgress = resumes.length > 0
    ? Math.round((resumes.filter((r) => r.status === "published").length / resumes.length) * 100)
    : 0;

  return (
    <div>
      <ConfettiCelebration show={showConfetti} onComplete={() => setShowConfetti(false)} />
      <AchievementBadge achievement={achievement} onClose={() => setAchievement(null)} />
      <MotivationalMessage trigger={actionTrigger} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold mb-2 font-heading gradient-text">
              Welcome back{session?.user?.name ? `, ${session.user.name.split(' ')[0]}` : ''}! 👋
            </h1>
            <p className="text-lg text-gray-600">Manage your resumes and build your career</p>
          </div>
          {resumes.length > 0 && (
            <div className="hidden md:block">
              <ProgressRing progress={completionProgress} size={100} label="Complete" showCheckmark={completionProgress === 100} />
            </div>
          )}
        </div>
      </motion.div>

      {/* Quick Stats */}
      {resumes.length > 0 && <QuickStats resumes={resumes} />}

      {/* Enhanced Stats */}
      {resumes.length > 0 && <ResumeStats resumes={resumes} />}

      <div className="glass rounded-2xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2 font-heading">My Resumes</h2>
            <p className="text-gray-600">
              {filteredResumes.length === resumes.length
                ? `${resumes.length} ${resumes.length === 1 ? "resume" : "resumes"}`
                : `Showing ${filteredResumes.length} of ${resumes.length} resumes`}
            </p>
          </div>
          <Link href="/dashboard/builder" className="w-full sm:w-auto">
            <Button 
              variant="primary" 
              size="md"
              className="w-full sm:w-auto whitespace-nowrap"
            >
              <span className="whitespace-nowrap">+ Create New</span>
            </Button>
          </Link>
        </div>

        {/* Search and Filter */}
        {resumes.length > 0 && (
          <ResumeSearchFilter
            onSearch={handleSearch}
            onFilter={handleFilter}
            totalCount={resumes.length}
          />
        )}

        {loading ? (
          <div className="text-center py-12">
            <LoadingSpinner size="md" text="Loading resumes..." />
          </div>
        ) : resumes.length === 0 ? (
          <EmptyState
            title="Start Your Journey"
            description="Create your first professional resume and take the first step towards your dream job!"
            actionLabel="Create Your First Resume"
            actionHref="/dashboard/builder"
            icon={FileText}
          />
        ) : filteredResumes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No resumes found matching your search criteria.</p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setFilters({});
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResumes.map((resume, index) => (
              <ResumeCard
                key={resume.id || resume._id}
                resume={resume}
                index={index}
                onDuplicate={handleDuplicate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
