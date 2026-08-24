"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { moodsSchema, type MoodsFormData } from "@/lib/story-form-schema";
import { useStoryForm } from "@/lib/story-form-context";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const moodOptions = [
  { value: "warm" as const, emoji: "🔥", label: "Warm", sublabel: "Amber, vanilla, spice" },
  { value: "cool" as const, emoji: "❄️", label: "Cool", sublabel: "Mint, eucalyptus, ocean" },
  { value: "fresh" as const, emoji: "🌿", label: "Fresh", sublabel: "Citrus, green, airy" },
  { value: "rich" as const, emoji: "🍷", label: "Rich", sublabel: "Oud, leather, dark woods" },
];

const placeOptions = [
  { value: "garden" as const, emoji: "🌸", label: "A Garden" },
  { value: "ocean" as const, emoji: "🌊", label: "The Ocean" },
  { value: "forest" as const, emoji: "🌲", label: "A Forest" },
  { value: "city" as const, emoji: "🏙️", label: "The City" },
];

const textureOptions = [
  { value: "soft" as const, emoji: "☁️", label: "Soft", sublabel: "Like cashmere" },
  { value: "crisp" as const, emoji: "✨", label: "Crisp", sublabel: "Like morning air" },
  { value: "smoky" as const, emoji: "💨", label: "Smoky", sublabel: "Like a fireside" },
  { value: "sweet" as const, emoji: "🍯", label: "Sweet", sublabel: "Like honey" },
];

export function StepMood() {
  const { chapters, moods, setMoods, nextStep, prevStep } = useStoryForm();
  const chapterCount = chapters?.chapters.length ?? 0;
  const [activeChapter, setActiveChapter] = useState(0);

  const { register, control, handleSubmit, watch, setValue } =
    useForm<MoodsFormData>({
      resolver: zodResolver(moodsSchema),
      defaultValues: moods ?? {
        moods: Array.from({ length: chapterCount }, () => ({
          mood: undefined,
          place: undefined,
          texture: undefined,
        })),
      },
    });

  const { fields } = useFieldArray({ control, name: "moods" });
  const currentMood = watch(`moods.${activeChapter}`);

  const goToNext = () => {
    if (activeChapter < chapterCount - 1) {
      setActiveChapter(activeChapter + 1);
    }
  };

  const goToPrev = () => {
    if (activeChapter > 0) {
      setActiveChapter(activeChapter - 1);
    }
  };

  const onSubmit = (data: MoodsFormData) => {
    setMoods(data);
    nextStep();
  };

  const currentChapterTitle = chapters?.chapters[activeChapter]?.title ?? `Chapter ${activeChapter + 1}`;

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl text-text-primary font-semibold text-center">
        Set the mood
      </h2>
      <p className="mt-3 text-text-muted text-center max-w-md mx-auto">
        Help us understand what each chapter smells like.
      </p>

      {/* Chapter tabs */}
      <div className="mt-8 flex justify-center gap-2">
        {fields.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveChapter(index)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer",
              activeChapter === index
                ? "bg-brass text-charcoal"
                : "bg-cream-dark text-text-muted hover:text-text-primary"
            )}
          >
            {chapters?.chapters[index]?.title || `Ch. ${index + 1}`}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-8 max-w-2xl mx-auto">
          <p className="text-center text-brass font-serif text-lg mb-6">
            For &ldquo;{currentChapterTitle}&rdquo;
          </p>

          {/* Mood selection */}
          <div className="mb-6">
            <p className="text-sm font-medium text-text-primary mb-3">
              This chapter feels…
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {moodOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setValue(`moods.${activeChapter}.mood`, option.value, {
                      shouldValidate: true,
                    })
                  }
                  className={cn(
                    "p-4 rounded-xl border-2 text-center transition-all cursor-pointer",
                    currentMood?.mood === option.value
                      ? "border-brass bg-brass/5 shadow-sm"
                      : "border-cream-dark hover:border-brass/40"
                  )}
                >
                  <span className="text-2xl">{option.emoji}</span>
                  <p className="mt-1 text-sm font-medium text-text-primary">
                    {option.label}
                  </p>
                  <p className="text-[10px] text-text-muted">{option.sublabel}</p>
                </button>
              ))}
            </div>
            <input type="hidden" {...register(`moods.${activeChapter}.mood`)} />
          </div>

          {/* Place selection */}
          <div className="mb-6">
            <p className="text-sm font-medium text-text-primary mb-3">
              Think of a place…
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {placeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setValue(`moods.${activeChapter}.place`, option.value, {
                      shouldValidate: true,
                    })
                  }
                  className={cn(
                    "p-4 rounded-xl border-2 text-center transition-all cursor-pointer",
                    currentMood?.place === option.value
                      ? "border-brass bg-brass/5 shadow-sm"
                      : "border-cream-dark hover:border-brass/40"
                  )}
                >
                  <span className="text-2xl">{option.emoji}</span>
                  <p className="mt-1 text-sm font-medium text-text-primary">
                    {option.label}
                  </p>
                </button>
              ))}
            </div>
            <input type="hidden" {...register(`moods.${activeChapter}.place`)} />
          </div>

          {/* Texture selection */}
          <div className="mb-6">
            <p className="text-sm font-medium text-text-primary mb-3">
              The texture is…
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {textureOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setValue(`moods.${activeChapter}.texture`, option.value, {
                      shouldValidate: true,
                    })
                  }
                  className={cn(
                    "p-4 rounded-xl border-2 text-center transition-all cursor-pointer",
                    currentMood?.texture === option.value
                      ? "border-brass bg-brass/5 shadow-sm"
                      : "border-cream-dark hover:border-brass/40"
                  )}
                >
                  <span className="text-2xl">{option.emoji}</span>
                  <p className="mt-1 text-sm font-medium text-text-primary">
                    {option.label}
                  </p>
                  <p className="text-[10px] text-text-muted">{option.sublabel}</p>
                </button>
              ))}
            </div>
            <input type="hidden" {...register(`moods.${activeChapter}.texture`)} />
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 max-w-2xl mx-auto flex gap-3 justify-between">
          <Button type="button" variant="ghost" onClick={prevStep}>
            <ChevronLeft size={16} /> Back
          </Button>

          <div className="flex gap-2">
            {activeChapter > 0 && (
              <Button type="button" variant="ghost" onClick={goToPrev}>
                Previous Chapter
              </Button>
            )}
            {activeChapter < chapterCount - 1 ? (
              <Button type="button" onClick={goToNext}>
                Next Chapter <ChevronRight size={16} />
              </Button>
            ) : (
              <Button type="submit" size="lg">
                Continue
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
