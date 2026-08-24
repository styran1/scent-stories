"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const stepLabels = [
  "Who",
  "Chapters",
  "Moods",
  "Details",
  "Preview",
  "Book",
];

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="w-full">
      {/* Step labels - desktop */}
      <div className="hidden md:flex justify-between mb-3">
        {stepLabels.map((label, index) => (
          <span
            key={label}
            className={cn(
              "text-xs transition-colors duration-300",
              index <= currentStep
                ? "text-brass font-medium"
                : "text-text-muted"
            )}
          >
            {label}
          </span>
        ))}
      </div>

      {/* Progress bar */}
      <div className="relative h-1 bg-cream-dark rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full brass-gradient rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>

      {/* Step indicator - mobile */}
      <div className="md:hidden mt-2 text-center">
        <span className="text-xs text-text-muted">
          Step {currentStep + 1} of {totalSteps}
        </span>
      </div>
    </div>
  );
}
