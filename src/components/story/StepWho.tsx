"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { whoSchema, type WhoFormData } from "@/lib/story-form-schema";
import { useStoryForm } from "@/lib/story-form-context";
import { Button } from "@/components/ui/button";
import { User, Heart, Users, Gift, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const options = [
  { value: "self" as const, label: "Myself", icon: User, description: "A gift to yourself" },
  { value: "partner" as const, label: "My Partner", icon: Heart, description: "A romantic story" },
  { value: "parent" as const, label: "A Parent", icon: Users, description: "Honor their journey" },
  { value: "friend" as const, label: "A Friend", icon: Gift, description: "A meaningful gift" },
  { value: "other" as const, label: "Someone Else", icon: HelpCircle, description: "Another special person" },
];

export function StepWho() {
  const { who, setWho, nextStep } = useStoryForm();

  const { handleSubmit, watch, setValue } = useForm<WhoFormData>({
    resolver: zodResolver(whoSchema),
    defaultValues: { recipient: who?.recipient },
  });

  const selected = watch("recipient");

  const onSubmit = (data: WhoFormData) => {
    setWho(data);
    nextStep();
  };

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl text-text-primary font-semibold text-center">
        Who is this story for?
      </h2>
      <p className="mt-3 text-text-muted text-center max-w-md mx-auto">
        This helps us set the right tone for your scent journey.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setValue("recipient", option.value, { shouldValidate: true })}
              className={cn(
                "p-5 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer",
                selected === option.value
                  ? "border-brass bg-brass/5 shadow-md"
                  : "border-cream-dark hover:border-brass/40 hover:shadow-sm"
              )}
            >
              <option.icon
                className={cn(
                  "mb-2 transition-colors",
                  selected === option.value ? "text-brass" : "text-text-muted"
                )}
                size={24}
              />
              <p className="font-medium text-text-primary text-sm">
                {option.label}
              </p>
              <p className="text-text-muted text-xs mt-0.5">
                {option.description}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button type="submit" size="lg" disabled={!selected}>
            Continue
          </Button>
        </div>
      </form>
    </div>
  );
}
