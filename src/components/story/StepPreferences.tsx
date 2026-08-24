"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { preferencesSchema, type PreferencesFormData } from "@/lib/story-form-schema";
import { useStoryForm } from "@/lib/story-form-context";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const budgetOptions = [
  { value: "standard" as const, label: "Standard", price: "Up to ₹4,999", description: "Single Chapter or small box" },
  { value: "premium" as const, label: "Premium", price: "₹14,999", description: "3-chapter Chapters Box" },
  { value: "luxury" as const, label: "Luxury", price: "₹24,999+", description: "5-chapter Extended Box" },
];

const timelineOptions = [
  { value: "standard" as const, label: "Standard", time: "2–3 weeks", description: "Worth the wait" },
  { value: "express" as const, label: "Express", time: "1 week", description: "Rush production (+₹500)" },
];

export function StepPreferences() {
  const { preferences, setPreferences, nextStep, prevStep } = useStoryForm();

  const { register, handleSubmit, watch, setValue, formState: { errors } } =
    useForm<PreferencesFormData>({
      resolver: zodResolver(preferencesSchema),
      defaultValues: preferences ?? {
        budget: undefined,
        timeline: undefined,
        allergies: "",
        isGift: false,
      },
    });

  const selectedBudget = watch("budget");
  const selectedTimeline = watch("timeline");
  const isGift = watch("isGift");

  const onSubmit = (data: PreferencesFormData) => {
    setPreferences(data);
    nextStep();
  };

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl text-text-primary font-semibold text-center">
        A few more details
      </h2>
      <p className="mt-3 text-text-muted text-center max-w-md mx-auto">
        Help us get the details right.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 max-w-2xl mx-auto space-y-8">
        {/* Budget */}
        <div>
          <p className="text-sm font-medium text-text-primary mb-3">
            Budget range
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {budgetOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setValue("budget", option.value, { shouldValidate: true })}
                className={cn(
                  "p-4 rounded-xl border-2 text-left transition-all cursor-pointer",
                  selectedBudget === option.value
                    ? "border-brass bg-brass/5 shadow-sm"
                    : "border-cream-dark hover:border-brass/40"
                )}
              >
                <p className="font-medium text-text-primary text-sm">{option.label}</p>
                <p className="text-brass text-xs font-medium mt-0.5">{option.price}</p>
                <p className="text-text-muted text-xs mt-0.5">{option.description}</p>
              </button>
            ))}
          </div>
          <input type="hidden" {...register("budget")} />
          {errors.budget && (
            <p className="mt-1 text-coral text-xs">{errors.budget.message}</p>
          )}
        </div>

        {/* Timeline */}
        <div>
          <p className="text-sm font-medium text-text-primary mb-3">
            When do you need it?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {timelineOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setValue("timeline", option.value, { shouldValidate: true })}
                className={cn(
                  "p-4 rounded-xl border-2 text-left transition-all cursor-pointer",
                  selectedTimeline === option.value
                    ? "border-brass bg-brass/5 shadow-sm"
                    : "border-cream-dark hover:border-brass/40"
                )}
              >
                <p className="font-medium text-text-primary text-sm">{option.label}</p>
                <p className="text-brass text-xs font-medium mt-0.5">{option.time}</p>
                <p className="text-text-muted text-xs mt-0.5">{option.description}</p>
              </button>
            ))}
          </div>
          <input type="hidden" {...register("timeline")} />
          {errors.timeline && (
            <p className="mt-1 text-coral text-xs">{errors.timeline.message}</p>
          )}
        </div>

        {/* Allergies */}
        <div>
          <label className="text-sm font-medium text-text-primary mb-2 block">
            Any scent sensitivities or allergies?
          </label>
          <Textarea
            {...register("allergies")}
            placeholder="e.g., sensitive to strong florals, allergic to nut-based oils..."
            rows={3}
          />
        </div>

        {/* Gift toggle */}
        <div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register("isGift")}
              className="w-5 h-5 rounded border-cream-dark text-brass accent-brass cursor-pointer"
            />
            <span className="text-sm text-text-primary">
              This is a gift for someone else
            </span>
          </label>
          {isGift && (
            <p className="mt-2 text-text-muted text-xs ml-8">
              We&apos;ll include a personalized gift card and hide pricing details.
            </p>
          )}
        </div>

        <div className="flex gap-3 justify-between pt-4">
          <Button type="button" variant="ghost" onClick={prevStep}>
            <ChevronLeft size={16} /> Back
          </Button>
          <Button type="submit" size="lg">
            Preview Your Story
          </Button>
        </div>
      </form>
    </div>
  );
}
