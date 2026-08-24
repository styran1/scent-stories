"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { chaptersSchema, type ChaptersFormData } from "@/lib/story-form-schema";
import { useStoryForm } from "@/lib/story-form-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const chapterColors = [
  "bg-coral",
  "bg-teal",
  "bg-sage",
  "bg-brass",
  "bg-walnut",
];

export function StepChapters() {
  const { chapters, setChapters, nextStep, prevStep } = useStoryForm();

  const { register, control, handleSubmit, watch, formState: { errors } } =
    useForm<ChaptersFormData>({
      resolver: zodResolver(chaptersSchema),
      defaultValues: chapters ?? {
        chapters: [
          { title: "", year: "", note: "", color: chapterColors[0] },
          { title: "", year: "", note: "", color: chapterColors[1] },
          { title: "", year: "", note: "", color: chapterColors[2] },
        ],
      },
    });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "chapters",
  });

  const [isExpanded, setIsExpanded] = useState<number | null>(null);

  const onSubmit = (data: ChaptersFormData) => {
    // Assign colors if not set
    const withColors = {
      chapters: data.chapters.map((ch, i) => ({
        ...ch,
        color: ch.color || chapterColors[i % chapterColors.length],
      })),
    };
    setChapters(withColors);
    nextStep();
  };

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl text-text-primary font-semibold text-center">
        Tell us your chapters
      </h2>
      <p className="mt-3 text-text-muted text-center max-w-md mx-auto">
        Each chapter is a milestone in your story. Give it a name and a year.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 max-w-2xl mx-auto">
        <div className="space-y-4">
          {fields.map((field, index) => (
            <div
              key={field.id}
              className={cn(
                "rounded-xl border-2 transition-all duration-200 overflow-hidden",
                isExpanded === index
                  ? "border-brass shadow-md"
                  : "border-cream-dark"
              )}
            >
              {/* Collapsed header */}
              <button
                type="button"
                className="w-full flex items-center gap-3 p-4 text-left cursor-pointer"
                onClick={() => setIsExpanded(isExpanded === index ? null : index)}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0",
                    chapterColors[index % chapterColors.length]
                  )}
                >
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {watch(`chapters.${index}.title`) || `Chapter ${index + 1}`}
                  </p>
                  <p className="text-xs text-text-muted">
                    {watch(`chapters.${index}.year`) || "No year set"}
                  </p>
                </div>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(index);
                      setIsExpanded(null);
                    }}
                    className="p-1 text-text-muted hover:text-coral transition-colors cursor-pointer"
                    aria-label={`Remove chapter ${index + 1}`}
                  >
                    <X size={16} />
                  </button>
                )}
              </button>

              {/* Expanded content */}
              {isExpanded === index && (
                <div className="px-4 pb-4 space-y-3 border-t border-cream-dark">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                    <div className="sm:col-span-2">
                      <label className="text-xs text-text-muted uppercase tracking-wider mb-1 block">
                        Chapter Title
                      </label>
                      <Input
                        {...register(`chapters.${index}.title`)}
                        placeholder="e.g., Our Wedding"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-text-muted uppercase tracking-wider mb-1 block">
                        Year
                      </label>
                      <Input
                        {...register(`chapters.${index}.year`)}
                        placeholder="2024"
                        maxLength={4}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-text-muted uppercase tracking-wider mb-1 block">
                      A short note (optional)
                    </label>
                    <Textarea
                      {...register(`chapters.${index}.note`)}
                      placeholder="A sentence about what this chapter means to you..."
                      rows={2}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add chapter button */}
        {fields.length < 5 && (
          <button
            type="button"
            onClick={() =>
              append({
                title: "",
                year: "",
                note: "",
                color: chapterColors[fields.length % chapterColors.length],
              })
            }
            className="mt-4 w-full p-3 rounded-xl border-2 border-dashed border-brass/30 text-brass text-sm font-medium hover:border-brass hover:bg-brass/5 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            Add a Chapter
          </button>
        )}

        {errors.chapters && (
          <p className="mt-2 text-coral text-sm text-center">
            {errors.chapters.message}
          </p>
        )}

        <div className="mt-8 flex gap-3 justify-between">
          <Button type="button" variant="ghost" onClick={prevStep}>
            <ChevronLeft size={16} /> Back
          </Button>
          <Button type="submit" size="lg">
            Continue
          </Button>
        </div>
      </form>
    </div>
  );
}
