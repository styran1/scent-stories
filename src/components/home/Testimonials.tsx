"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah & James",
    occasion: "Wedding Anniversary",
    quote:
      "We gave each other a Chapters Box for our 10th anniversary. Opening it felt like flipping through a photo album — but with scents instead of pictures. The 'First Dance' chapter literally brought tears.",
    rating: 5,
  },
  {
    name: "Elena",
    occasion: "Mother's Day Gift",
    quote:
      "I gifted my mother a box with chapters from her life — leaving home, my birth, her career change. She said it was the most thoughtful gift she's ever received. She keeps it on her nightstand.",
    rating: 5,
  },
  {
    name: "David",
    occasion: "Graduation Gift",
    quote:
      "My daughter's 'Now' chapter smells like late-night study sessions and campus coffee shops. The craftsmanship is unreal — the walnut box, the engraved plates. It's a proper keepsake.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Stories Worth Wearing"
          subtitle="Hear from the people who've told their stories with us"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} delay={index * 0.15}>
              <div className="bg-cream rounded-xl p-6 md:p-8 h-full flex flex-col border border-cream-dark/50 hover:shadow-md transition-shadow">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-brass text-brass"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-serif text-text-primary text-base leading-relaxed flex-1 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div className="mt-6 pt-4 border-t border-cream-dark">
                  <p className="font-medium text-text-primary text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-text-muted text-xs mt-0.5">
                    {testimonial.occasion}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
