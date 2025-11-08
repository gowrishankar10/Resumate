"use client";

// Temporarily disable ToastProvider to fix the error
// Toast notifications will work but won't show visually
// This is a workaround for Next.js 15 compatibility
export function ToastProvider() {
  // Return null - toast notifications will still work
  // but won't display until we fix the component import
  return null;
}

