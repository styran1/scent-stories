"use client";

import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";

const ranks = ["Initiate", "Apprentice", "Nose", "Connoisseur"];

export interface Experience {
  title: string;
  description: string;
  icon: LucideIcon;
  timing: string;
}

export function ExperienceCard({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  const Icon = experience.icon;

  return (
    <AnimatedSection delay={index * 0.1}>
      <div className="h-full bg-warm-white rounded-xl border border-cream-dark/60 p-6 hover:shadow-md hover:border-brass/30 transition-all duration-300">
        <div className="w-11 h-11 rounded-full bg-brass/10 flex items-center justify-center">
          <Icon className="text-brass" size={20} />
        </div>
        <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-text-muted">
          {experience.timing}
        </p>
        <h3 className="mt-2 font-serif text-xl text-text-primary">{experience.title}</h3>
        <p className="mt-2 text-sm text-text-muted leading-relaxed">
          {experience.description}
        </p>
      </div>
    </AnimatedSection>
  );
}

export function SocietyCardSample({
  societyId = "SS-0147",
  rankIndex = 2,
  completed = 7,
}: {
  societyId?: string;
  rankIndex?: number;
  completed?: number;
}) {
  const rank = ranks[rankIndex];
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -1.5, y: 20 }}
      whileInView={{ opacity: 1, rotate: -1.5, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="relative w-full max-w-sm mx-auto bg-charcoal text-cream rounded-xl p-6 border border-brass/30 shadow-2xl overflow-hidden"
    >
      <div className="absolute inset-0 book-texture opacity-10" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.3em] text-brass">
            Scent Society
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-cream/40">
            Member
          </span>
        </div>
        <p className="mt-8 font-serif text-2xl tracking-[0.15em]">{societyId}</p>
        <div className="mt-1 h-[1px] w-12 brass-gradient" />
        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-cream/40">Rank</p>
            <p className="font-serif text-lg">{rank}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cream/40">
              Challenges
            </p>
            <p className="font-serif text-lg">{completed} completed</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-4 gap-2">
          {ranks.map((name, index) => (
            <div key={name}>
              <span
                className={cn(
                  "block text-[9px] uppercase tracking-wider",
                  index <= rankIndex ? "text-brass" : "text-cream/25"
                )}
              >
                {name}
              </span>
              <span
                className={cn(
                  "mt-1 block h-[2px]",
                  index <= rankIndex ? "bg-brass" : "bg-cream/15"
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
