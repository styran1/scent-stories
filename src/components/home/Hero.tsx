"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background texture / gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal" />
      <div className="absolute inset-0 book-texture opacity-20" />

      {/* Decorative brass lines */}
      <div className="absolute top-0 left-1/4 w-[1px] h-32 brass-gradient opacity-20" />
      <div className="absolute bottom-0 right-1/4 w-[1px] h-32 brass-gradient opacity-20" />
      <div className="absolute top-1/3 left-0 w-32 h-[1px] brass-gradient opacity-20" />
      <div className="absolute bottom-1/3 right-0 w-32 h-[1px] brass-gradient opacity-20" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-brass text-xs md:text-sm uppercase tracking-[0.3em] mb-6"
        >
          The Chapters Collection
        </motion.p>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream font-semibold leading-tight"
        >
          Every chapter
          <br />
          <span className="text-brass">has a scent</span>
        </motion.h1>

        {/* Brass divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mx-auto mt-8 h-[1px] w-24 brass-gradient origin-center"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-8 text-cream/60 text-base md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          A personalized perfume collection that tells your life story.
          <br className="hidden sm:block" />
          Choose your chapters. We&apos;ll match the scents.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/build-your-story">
            <Button variant="primary" size="lg">
              Build Your Story
            </Button>
          </Link>
          <Link href="/product">
            <Button variant="secondary" size="lg" className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream">
              Explore the Collection
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="text-cream/30" size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
