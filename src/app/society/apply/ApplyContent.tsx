"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ApplyForm } from "@/components/society/ApplyForm";
import { ArrowLeft } from "lucide-react";

export function ApplyContent() {
  return (
    <section className="py-16 md:py-24 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/society"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft size={14} /> Back to Scent Society
        </Link>

        <AnimatedSection className="mt-8">
          <p className="text-brass text-xs uppercase tracking-[0.3em]">Request an invitation</p>
          <h1 className="mt-3 font-serif text-3xl md:text-4xl text-text-primary font-semibold">
            Tell us why you want in
          </h1>
          <p className="mt-3 text-text-muted leading-relaxed max-w-xl">
            We read every request ourselves. A few sentences are enough. Short
            answers are fine; honest ones are better.
          </p>
        </AnimatedSection>

        <div className="mt-8">
          <ApplyForm />
        </div>
      </div>
    </section>
  );
}
