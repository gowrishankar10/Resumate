"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  steps: string[];
}

export function ProgressBar({ currentStep, totalSteps, steps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full mb-8">
      {/* Progress Bar */}
      <div className="glass-light rounded-full h-3 overflow-hidden relative">
        <motion.div
          className="h-full gradient-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Step Labels */}
      <div className="flex justify-between mt-4">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <div key={step} className="flex flex-col items-center flex-1">
              <div className="flex items-center w-full">
                {/* Step Circle */}
                <div className="flex flex-col items-center flex-1">
                  <motion.div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center
                      font-semibold text-sm transition-all duration-300
                      ${
                        isCompleted
                          ? "bg-primary text-white glass shadow-glass-md"
                          : isActive
                          ? "glass-button text-white shadow-glass-md scale-110"
                          : "glass-light text-gray-500"
                      }
                    `}
                    whileHover={isActive || isCompleted ? { scale: 1.1 } : {}}
                  >
                    {isCompleted ? "✓" : stepNumber}
                  </motion.div>
                  <span
                    className={`
                      mt-2 text-xs font-medium text-center
                      ${isActive ? "glass-heading" : "glass-subtle"}
                    `}
                  >
                    {step}
                  </span>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 mt-[-20px] relative">
                    <div className="glass-light h-full w-full rounded-full" />
                    {isCompleted && (
                      <motion.div
                        className="absolute top-0 left-0 h-full gradient-primary rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Text */}
      <div className="text-center mt-4">
        <span className="text-sm glass-subtle">
          Step {currentStep} of {totalSteps}
        </span>
      </div>
    </div>
  );
}


