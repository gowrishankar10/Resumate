"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Keyboard } from "lucide-react";
import { useState, useEffect } from "react";

export function KeyboardShortcuts() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only add event listener on client side
    if (typeof window === 'undefined') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault();
        setShow(!show);
      }
      if (e.key === "Escape") {
        setShow(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [show]);

  const shortcuts = [
    { key: "⌘ + S", description: "Save resume" },
    { key: "⌘ + P", description: "Preview resume" },
    { key: "⌘ + /", description: "Show shortcuts" },
    { key: "Esc", description: "Close dialogs" },
  ];

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShow(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-2xl shadow-2xl p-6 max-w-md max-h-[85vh] overflow-y-auto border border-gray-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <Keyboard className="text-primary" size={24} />
              <h3 className="text-xl font-bold text-gray-900">Keyboard Shortcuts</h3>
            </div>
            <div className="space-y-3">
              {shortcuts.map((shortcut, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                  <span className="text-gray-700">{shortcut.description}</span>
                  <kbd className="px-3 py-1 bg-primary/10 text-primary rounded text-sm font-mono border border-primary/20">
                    {shortcut.key}
                  </kbd>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShow(false)}
              className="mt-4 w-full bg-primary text-white py-2 font-medium rounded-full hover:bg-primary/90 transition-colors"
            >
              Got it!
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

