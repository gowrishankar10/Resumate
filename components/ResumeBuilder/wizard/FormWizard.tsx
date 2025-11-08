"use client";

import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProgressBar } from "./ProgressBar";
import { Button } from "@/components/ui/Button";
// GlassPanel removed - using standard div with glass classes

interface Step {
  id: string;
  title: string;
  component: ReactNode;
}

interface FormWizardProps {
  steps: Step[];
  onComplete?: (data: any) => void;
  onStepChange?: (step: number) => void;
}

export function FormWizard({ steps, onComplete, onStepChange }: FormWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});

  const stepLabels = steps.map((step) => step.title);
  const totalSteps = steps.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  const nextStep = () => {
    if (!isLastStep) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      onStepChange?.(newStep);
    } else {
      onComplete?.(formData);
    }
  };

  const previousStep = () => {
    if (!isFirstStep) {
      const newStep = currentStep - 1;
      setCurrentStep(newStep);
      onStepChange?.(newStep);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
      onStepChange?.(step);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="glass-panel mb-6 p-4">
        <ProgressBar
          currentStep={currentStep + 1}
          totalSteps={totalSteps}
          steps={stepLabels}
        />
      </div>

      {/* Step Content */}
      <div className="glass-panel mb-6 p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {steps[currentStep].component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button
          onClick={previousStep}
          disabled={isFirstStep}
          variant="outline"
        >
          Previous
        </Button>

        <div className="flex gap-2">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => goToStep(index)}
              className={`
                w-2 h-2 rounded-full transition-all
                ${
                  index === currentStep
                    ? "bg-primary w-8"
                    : index < currentStep
                    ? "bg-primary/50"
                    : "bg-gray-300"
                }
              `}
            />
          ))}
        </div>

        <Button onClick={nextStep} variant="primary">
          {isLastStep ? "Complete" : "Next"}
        </Button>
      </div>
    </div>
  );
}


