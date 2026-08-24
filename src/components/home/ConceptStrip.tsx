"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BookOpen, FlaskConical, Gift } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    number: "01",
    title: "Choose Your Chapters",
    description:
      "Tell us about the moments that define your story — weddings, milestones, turning points. Each chapter becomes a unique scent.",
  },
  {
    icon: FlaskConical,
    number: "02",
    title: "We Match the Scents",
    description:
      "Our fragrance artisans translate your memories into carefully crafted perfumes, each capturing the essence of a chapter.",
  },
  {
    icon: Gift,
    number: "03",
    title: "Your Story, Bottled",
    description:
      "Receive a beautifully crafted book box with your personalized chapters — each bottle engraved with its title and date.",
  },
];

export function ConceptStrip() {
  return (
    <section className="py-20 md:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How It Works"
          subtitle="From memory to fragrance in three simple steps"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <AnimatedSection key={step.number} delay={index * 0.15}>
              <div className="text-center group">
                {/* Icon */}
                <div className="mx-auto mb-6 w-16 h-16 rounded-full border-2 border-brass/30 flex items-center justify-center group-hover:border-brass group-hover:bg-brass/5 transition-all duration-300">
                  <step.icon className="text-brass" size={24} />
                </div>

                {/* Number */}
                <span className="text-brass text-xs font-medium tracking-[0.2em] uppercase">
                  Step {step.number}
                </span>

                {/* Title */}
                <h3 className="mt-3 font-serif text-xl md:text-2xl text-text-primary font-semibold">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-text-muted text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
