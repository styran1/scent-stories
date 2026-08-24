"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PenLine, Sparkles, Eye, Truck } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    step: "1",
    title: "Tell Your Story",
    description:
      "Share the chapters of your life through our guided questionnaire. Each milestone, each turning point.",
    time: "5–10 minutes",
  },
  {
    icon: Sparkles,
    step: "2",
    title: "Scent Consultation",
    description:
      "Our artisans match your memories to the perfect fragrances. We may reach out to refine the details.",
    time: "1–2 days",
  },
  {
    icon: Eye,
    step: "3",
    title: "Digital Preview",
    description:
      "See a digital mockup of your personalized box — titles, engravings, and bottle designs — before we craft it.",
    time: "3–5 days",
  },
  {
    icon: Truck,
    step: "4",
    title: "Crafted & Delivered",
    description:
      "Your chapters are hand-assembled and shipped in a protective keepsake sleeve. Made to order, just for you.",
    time: "2–3 weeks",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
      <div className="absolute inset-0 book-texture opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Your Journey"
          subtitle="From story to scent — here's what to expect"
          dark
        />

        <div className="relative">
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-[1px] bg-brass/20" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, index) => (
              <AnimatedSection key={step.step} delay={index * 0.15}>
                <div className="relative text-center">
                  <div className="relative z-10 mx-auto mb-6 w-12 h-12 rounded-full bg-brass flex items-center justify-center">
                    <span className="font-serif text-charcoal font-bold text-lg">
                      {step.step}
                    </span>
                  </div>

                  <step.icon className="mx-auto text-brass/60" size={20} />

                  <h3 className="mt-4 font-serif text-lg font-semibold text-cream">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-cream/50 text-sm leading-relaxed max-w-[220px] mx-auto">
                    {step.description}
                  </p>

                  <p className="mt-3 text-brass/70 text-xs uppercase tracking-wider">
                    {step.time}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
