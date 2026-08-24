"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function AddChapterTeaser() {
  return (
    <section className="py-20 md:py-28 bg-warm-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative bg-cream rounded-2xl p-8 md:p-14 border border-cream-dark overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-brass/5 to-transparent rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-brass/5 to-transparent rounded-tr-full" />
            <div className="relative flex flex-col md:flex-row items-center gap-8">
              <div className="shrink-0 w-16 h-16 rounded-full border-2 border-brass/30 flex items-center justify-center">
                <Plus className="text-brass" size={28} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="font-serif text-2xl md:text-3xl text-text-primary font-semibold">Add a Chapter</h2>
                <p className="mt-2 text-text-muted leading-relaxed max-w-lg">Your story doesn’t end. As new milestones happen — promotions, moves, new relationships — add them as new chapters to your existing box.</p>
              </div>
              <Link href="/product" className="shrink-0"><Button variant="secondary" size="lg">Learn More</Button></Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
