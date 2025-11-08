"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Palette } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ColorPickerProps {
  primaryColor: string;
  accentColor: string;
  onPrimaryColorChange: (color: string) => void;
  onAccentColorChange: (color: string) => void;
}

const presetColors = [
  { name: "Teal", primary: "#00C49A", accent: "#4AE3B5" },
  { name: "Blue", primary: "#3B82F6", accent: "#60A5FA" },
  { name: "Purple", primary: "#8B5CF6", accent: "#A78BFA" },
  { name: "Green", primary: "#10B981", accent: "#34D399" },
  { name: "Red", primary: "#EF4444", accent: "#F87171" },
  { name: "Orange", primary: "#F59E0B", accent: "#FBBF24" },
  { name: "Pink", primary: "#EC4899", accent: "#F472B6" },
  { name: "Indigo", primary: "#6366F1", accent: "#818CF8" },
  { name: "Cyan", primary: "#06B6D4", accent: "#22D3EE" },
  { name: "Emerald", primary: "#059669", accent: "#10B981" },
];

export function ColorPicker({ primaryColor, accentColor, onPrimaryColorChange, onAccentColorChange }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when picker is open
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

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2"
      >
        <Palette size={18} />
        <span>Colors</span>
      </Button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full right-0 mt-2 z-50 glass rounded-2xl p-6 shadow-2xl min-w-[320px] max-w-[400px] max-h-[85vh] overflow-y-auto"
          >
            <h3 className="text-lg font-semibold mb-4 font-heading">Customize Colors</h3>

            {/* Preset Colors */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-3 block">Preset Themes</label>
              <div className="grid grid-cols-5 gap-2">
                {presetColors.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => {
                      onPrimaryColorChange(preset.primary);
                      onAccentColorChange(preset.accent);
                      setIsOpen(false);
                    }}
                    className="relative group"
                    title={preset.name}
                  >
                    <div className="w-10 h-10 rounded-lg border-2 border-gray-200 overflow-hidden flex">
                      <div
                        className="flex-1"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <div
                        className="flex-1"
                        style={{ backgroundColor: preset.accent }}
                      />
                    </div>
                    {primaryColor === preset.primary && (
                      <div className="absolute inset-0 border-2 border-primary rounded-lg" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Color */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Primary Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => onPrimaryColorChange(e.target.value)}
                  className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={primaryColor}
                  onChange={(e) => onPrimaryColorChange(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="#00C49A"
                />
              </div>
            </div>

            {/* Accent Color */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Accent Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => onAccentColorChange(e.target.value)}
                  className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={accentColor}
                  onChange={(e) => onAccentColorChange(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="#4AE3B5"
                />
              </div>
            </div>

            {/* Preview */}
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg"
                  style={{ backgroundColor: primaryColor }}
                />
                <div
                  className="w-12 h-12 rounded-lg"
                  style={{ backgroundColor: accentColor }}
                />
                <div className="flex-1">
                  <div
                    className="h-3 rounded mb-2"
                    style={{ backgroundColor: primaryColor }}
                  />
                  <div
                    className="h-2 rounded"
                    style={{ backgroundColor: accentColor, width: "70%" }}
                  />
                </div>
              </div>
            </div>

            <Button
              variant="primary"
              onClick={() => setIsOpen(false)}
              className="w-full mt-4"
            >
              Done
            </Button>
          </motion.div>
        </>
      )}
    </div>
  );
}

