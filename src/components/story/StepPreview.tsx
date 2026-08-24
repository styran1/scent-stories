"use client";

import { useStoryForm } from "@/lib/story-form-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, Edit3 } from "lucide-react";

const moodEmojis: Record<string, string> = {
  warm: "🔥",
  cool: "❄️",
  fresh: "🌿",
  rich: "🍷",
};

const placeEmojis: Record<string, string> = {
  garden: "🌸",
  ocean: "🌊",
  forest: "🌲",
  city: "🏙️",
};

const textureEmojis: Record<string, string> = {
  soft: "☁️",
  crisp: "✨",
  smoky: "💨",
  sweet: "🍯",
};

export function StepPreview() {
  const {
    who,
    chapters,
    moods,
    preferences,
    prevStep,
    nextStep,
    setStep,
  } = useStoryForm();

  const recipientLabel: Record<string, string> = {
    self: "Myself",
    partner: "My Partner",
    parent: "A Parent",
    friend: "A Friend",
    other: "Someone Special",
  };

  const budgetLabel: Record<string, string> = {
    standard: "Standard (up to ₹4,999)",
    premium: "Premium (₹14,999)",
    luxury: "Luxury (₹24,999+)",
  };

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl text-text-primary font-semibold text-center">
        Your story so far
      </h2>
      <p className="mt-3 text-text-muted text-center max-w-md mx-auto">
        A beautiful story. Let&apos;s bring it to life.
      </p>

      <div className="mt-10 max-w-2xl mx-auto space-y-4">
        {/* Recipient */}
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-text-muted uppercase tracking-wider">
                This story is for
              </p>
              <p className="font-serif text-lg font-semibold text-text-primary">
                {who ? recipientLabel[who.recipient] : "Not set"}
              </p>
            </div>
            <button
              onClick={() => setStep(0)}
              className="text-brass hover:text-brass-dark transition-colors cursor-pointer"
              aria-label="Edit recipient"
            >
              <Edit3 size={16} />
            </button>
          </CardContent>
        </Card>

        {/* Chapters */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-text-muted uppercase tracking-wider">
                Your Chapters
              </p>
              <button
                onClick={() => setStep(1)}
                className="text-brass hover:text-brass-dark transition-colors cursor-pointer"
                aria-label="Edit chapters"
              >
                <Edit3 size={16} />
              </button>
            </div>
            <div className="space-y-3">
              {chapters?.chapters.map((chapter, index) => {
                const mood = moods?.moods[index];
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg bg-cream/50"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5"
                      style={{
                        backgroundColor: `var(--color-${chapter.color?.replace("bg-", "") || "brass"})`,
                      }}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-primary text-sm">
                        {chapter.title || `Chapter ${index + 1}`}
                      </p>
                      <p className="text-text-muted text-xs">{chapter.year}</p>
                      {mood && (
                        <div className="flex gap-2 mt-1">
                          <span className="text-xs" title="Mood">
                            {moodEmojis[mood.mood]}
                          </span>
                          <span className="text-xs" title="Place">
                            {placeEmojis[mood.place]}
                          </span>
                          <span className="text-xs" title="Texture">
                            {textureEmojis[mood.texture]}
                          </span>
                        </div>
                      )}
                      {chapter.note && (
                        <p className="text-text-muted text-xs italic mt-1">
                          &ldquo;{chapter.note}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-text-muted uppercase tracking-wider">
                Preferences
              </p>
              <button
                onClick={() => setStep(3)}
                className="text-brass hover:text-brass-dark transition-colors cursor-pointer"
                aria-label="Edit preferences"
              >
                <Edit3 size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-text-muted text-xs">Budget</p>
                <p className="text-text-primary font-medium">
                  {preferences?.budget ? budgetLabel[preferences.budget] : "Not set"}
                </p>
              </div>
              <div>
                <p className="text-text-muted text-xs">Timeline</p>
                <p className="text-text-primary font-medium">
                  {preferences?.timeline === "express"
                    ? "Express (1 week)"
                    : preferences?.timeline === "standard"
                      ? "Standard (2–3 weeks)"
                      : "Not set"}
                </p>
              </div>
              <div>
                <p className="text-text-muted text-xs">Gift</p>
                <p className="text-text-primary font-medium">
                  {preferences?.isGift ? "Yes" : "No"}
                </p>
              </div>
              {preferences?.allergies && (
                <div className="col-span-2">
                  <p className="text-text-muted text-xs">Sensitivity notes</p>
                  <p className="text-text-primary font-medium text-xs">
                    {preferences.allergies}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 max-w-2xl mx-auto flex gap-3 justify-between">
        <Button type="button" variant="ghost" onClick={prevStep}>
          <ChevronLeft size={16} /> Back
        </Button>
        <Button type="button" size="lg" onClick={nextStep}>
          Book a Consultation
        </Button>
      </div>
    </div>
  );
}
