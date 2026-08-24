"use client";

import { AnimatePresence, motion } from "motion/react";
import { useStoryForm } from "@/lib/story-form-context";
import { ProgressBar } from "./ProgressBar";
import { StepWho } from "./StepWho";
import { StepChapters } from "./StepChapters";
import { StepMood } from "./StepMood";
import { StepPreferences } from "./StepPreferences";
import { StepPreview } from "./StepPreview";
import { StepBooking } from "./StepBooking";

const steps = [
  StepWho,
  StepChapters,
  StepMood,
  StepPreferences,
  StepPreview,
  StepBooking,
];

export function StoryWizard() {
  const { currentStep, totalSteps } = useStoryForm();
  const StepComponent = steps[currentStep];

  return (
    <div className="min-h-[70vh] py-12">
      {/* Progress */}
      <div className="max-w-2xl mx-auto px-4 mb-12">
        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
      </div>

      {/* Step content with animation */}
      <div className="px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <StepComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
