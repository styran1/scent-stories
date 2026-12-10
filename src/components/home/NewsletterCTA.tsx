"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative bg-charcoal rounded-2xl p-8 md:p-16 text-center overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-1/4 w-[1px] h-20 brass-gradient opacity-20" />
            <div className="absolute bottom-0 right-1/4 w-[1px] h-20 brass-gradient opacity-20" />

            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
              Start Your Story
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-cream font-semibold max-w-xl mx-auto">
              Begin with a single chapter
            </h2>
            <p className="mt-4 text-cream/50 max-w-md mx-auto text-sm md:text-base">
              Sign up for early access, scent guides, and stories worth wearing.
              Be the first to know when we launch.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 text-brass font-medium"
              >
                Thank you — your story is just beginning.
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 min-w-0 h-12 px-4 rounded-lg bg-charcoal-light border border-cream/20 text-cream placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-brass text-sm"
                />
                <button
                  type="submit"
                  className="h-12 px-8 rounded-lg bg-brass text-charcoal font-medium text-sm hover:bg-brass-light transition-colors cursor-pointer whitespace-nowrap"
                >
                  Get Started
                </button>
              </form>
            )}

            <p className="mt-4 text-cream/30 text-xs">
              No spam. Just stories and scents.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
