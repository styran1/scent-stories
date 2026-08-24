"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Heart, Baby, GraduationCap, Crown, Flower2, CalendarHeart } from "lucide-react";

const occasions = [
  {
    icon: Heart,
    title: "Wedding or Anniversary",
    description:
      "Tell the story of your relationship — from first date to forever. The most personal wedding gift possible.",
  },
  {
    icon: Baby,
    title: "New Baby",
    description:
      "Capture the chapters of parenthood. From 'the news' to 'first steps' — a story that grows with your family.",
  },
  {
    icon: GraduationCap,
    title: "Graduation",
    description:
      "Mark the end of one chapter and the beginning of another. A keepsake they'll treasure for decades.",
  },
  {
    icon: Crown,
    title: "Milestone Birthday",
    description:
      "30, 50, 70 — major birthdays deserve a major gift. Tell their story in scent.",
  },
  {
    icon: Flower2,
    title: "Memorial",
    description:
      "Honor someone's life through the moments that defined them. A beautiful, lasting tribute.",
  },
  {
    icon: CalendarHeart,
    title: "Just Because",
    description:
      "Sometimes the best gifts have no occasion at all. Just love, expressed through story and scent.",
  },
];

export function GiftContent() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
              Gift a Story
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold">
              Give the gift of
              <br />
              <span className="text-brass">a story</span>
            </h1>
            <p className="mt-6 text-cream/50 max-w-xl mx-auto leading-relaxed">
              Not just a perfume. A collection of someone&apos;s most meaningful
              moments, bottled and engraved as a keepsake they&apos;ll never forget.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/build-your-story">
                <Button variant="primary" size="lg">
                  Start a Gifted Story
                </Button>
              </Link>
              <Link href="/book-consultation">
                <Button
                  variant="secondary"
                  size="lg"
                  className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
                >
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How Gifting Works */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How Gifting Works"
            subtitle="We make it easy to give something truly personal"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Tell Us Their Story",
                description:
                  "Share the milestones of the person you're gifting. We'll guide you through a simple questionnaire.",
              },
              {
                step: "2",
                title: "We Craft the Scents",
                description:
                  "Our artisans match each chapter to a unique fragrance. You'll receive a digital preview for approval.",
              },
              {
                step: "3",
                title: "A Keepsake They'll Treasure",
                description:
                  "The personalized Chapters Box is shipped in a gift-ready presentation, with a handwritten note option.",
              },
            ].map((item, index) => (
              <AnimatedSection key={item.step} delay={index * 0.15}>
                <div className="text-center">
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-brass flex items-center justify-center">
                    <span className="font-serif text-charcoal font-bold text-lg">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-text-muted text-sm leading-relaxed max-w-xs mx-auto">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Perfect For Every Occasion"
            subtitle="Any moment worth remembering deserves a scent"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {occasions.map((occasion, index) => (
              <AnimatedSection key={occasion.title} delay={index * 0.1}>
                <div className="bg-warm-white rounded-xl p-6 border border-cream-dark/50 hover:shadow-md hover:border-brass/20 transition-all duration-300 h-full">
                  <occasion.icon className="text-brass mb-3" size={28} />
                  <h3 className="font-serif text-lg font-semibold text-text-primary">
                    {occasion.title}
                  </h3>
                  <p className="mt-2 text-text-muted text-sm leading-relaxed">
                    {occasion.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-24 bg-charcoal text-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold">
              The most personal gift
              <br />
              <span className="text-brass">you&apos;ll ever give</span>
            </h2>
            <p className="mt-4 text-cream/50 max-w-lg mx-auto">
              Starts at ₹4,999 for a Single Chapter, or ₹14,999 for a full Chapters Box.
              Made to order, delivered in 2–3 weeks.
            </p>
            <div className="mt-8">
              <Link href="/build-your-story">
                <Button variant="primary" size="xl">
                  Start a Gifted Story
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
