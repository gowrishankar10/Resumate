"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  MoreVertical, 
  Copy, 
  Trash2, 
  Download, 
  Eye, 
  Edit,
  Calendar,
  FileText
} from "lucide-react";
import { toast } from "react-toastify";

interface ResumeCardProps {
  resume: any;
  index: number;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ResumeCard({ resume, index, onDuplicate, onDelete }: ResumeCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const handleDuplicate = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDuplicate(resume.id || resume._id);
    setShowMenu(false);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${resume.name}"?`)) {
      onDelete(resume.id || resume._id);
      setShowMenu(false);
    }
  };

  const getCompletionPercentage = () => {
    let filled = 0;
    let total = 7;
    
    if (resume.name) filled++;
    if (resume.email) filled++;
    if (resume.title) filled++;
    if (resume.summary) filled++;
    if (resume.skills?.length > 0) filled++;
    if (resume.experience?.length > 0) filled++;
    if (resume.education?.length > 0) filled++;
    
    return Math.round((filled / total) * 100);
  };

  const completion = getCompletionPercentage();
  const lastEdited = new Date(resume.updatedAt);
  const isRecent = (Date.now() - lastEdited.getTime()) < 24 * 60 * 60 * 1000; // Last 24 hours

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass rounded-xl p-5 border border-gray-200 hover:border-primary cursor-pointer relative overflow-hidden group"
    >
      {/* Hover Gradient */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
      
      {/* Menu Button */}
      <div className="absolute top-3 right-3 z-20">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <MoreVertical size={18} className="text-gray-500" />
        </button>

        {/* Dropdown Menu */}
        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(false);
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute right-0 top-10 z-20 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[160px]"
            >
              <Link
                href={`/dashboard/builder?resume=${resume.id || resume._id}`}
                onClick={() => setShowMenu(false)}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
              >
                <Edit size={16} />
                <span>Edit</span>
              </Link>
              <button
                onClick={handleDuplicate}
                className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
              >
                <Copy size={16} />
                <span>Duplicate</span>
              </button>
              <div className="border-t border-gray-200 my-1" />
              <button
                onClick={handleDelete}
                className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50 text-red-600"
              >
                <Trash2 size={16} />
                <span>Delete</span>
              </button>
            </motion.div>
          </>
        )}
      </div>

      <Link href={`/dashboard/builder?resume=${resume.id || resume._id}`}>
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg truncate">{resume.name || "Untitled Resume"}</h3>
              <p className="text-sm text-gray-600 truncate mt-1">{resume.email || "No email"}</p>
            </div>
            {resume.status === "draft" && (
              <span className="ml-2 px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full flex items-center gap-1 flex-shrink-0">
                <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full animate-pulse" />
                Draft
              </span>
            )}
            {resume.status === "published" && (
              <span className="ml-2 px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full flex items-center gap-1 flex-shrink-0">
                <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                Published
              </span>
            )}
          </div>

          {/* Completion Bar */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600">Completion</span>
              <span className="text-xs font-medium text-primary">{completion}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completion}%` }}
                transition={{ duration: 0.5 }}
                className="bg-primary h-1.5 rounded-full"
              />
            </div>
          </div>

          {/* Metadata */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span className={isRecent ? "text-primary font-medium" : ""}>
                {isRecent ? "Today" : lastEdited.toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <FileText size={12} />
              <span className="capitalize">{resume.template || "classic"}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

