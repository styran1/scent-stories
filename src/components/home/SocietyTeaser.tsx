"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";
import { KeyRound, Users, Wine, BookOpen } from "lucide-react";

const experiences = [
  {
    icon: Wine,
    title: "Blind fragrance tables",
    text: "Small tastings where the label stays hidden until the last note.",
  },
  {
    icon: BookOpen,
    title: "A record of what you learn",
    text: "Every scent you name is kept in your own member record.",
  },
];

export function SocietyTeaser() {
  return (
    <section className="pt-4 md:pt-6 pb-16 md:pb-20 bg-cream-dark/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="bg-cream border border-cream-dark rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: story */}
              <div className="p-6 sm:p-8 lg:p-12 flex flex-col">
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-brass" />
                  <p className="text-brass text-[10px] uppercase tracking-[0.3em]">
                    Scent Society
                  </p>
                </div>
                <h3 className="mt-4 font-serif text-3xl md:text-4xl leading-tight text-text-primary">
                  A private fragrance club
                </h3>
                <p className="mt-4 text-text-muted leading-relaxed">
                  Some experiences are better kept exclusive. A small number of
                  invitations go out each month.
                </p>

                <div className="mt-6 space-y-4 flex-1">
                  {experiences.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <item.icon size={18} className="text-brass mt-0.5 shrink-0" />
                      <div>
                        <p className="text-text-primary text-sm font-medium">
                          {item.title}
                        </p>
                        <p className="text-text-muted text-sm leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link href="/society">
                    <Button variant="primary" className="w-full sm:w-auto">
                      Visit the Society
                    </Button>
                  </Link>
                  <Link href="/society/apply">
                    <Button variant="secondary" className="w-full sm:w-auto">
                      Request an Invitation
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right: membership note */}
              <div className="border-t lg:border-t-0 lg:border-l border-cream-dark bg-warm-white p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-brass/70">
                  <KeyRound size={16} />
                  <p className="text-[10px] uppercase tracking-[0.3em]">
                    Membership
                  </p>
                </div>

                <p className="mt-4 font-serif text-2xl md:text-3xl text-text-primary">
                  Initiate to Connoisseur
                </p>

                <div className="mt-5 space-y-2 text-sm text-text-muted">
                  <p className="flex items-center justify-between border-b border-cream-dark pb-2">
                    <span>Ranks</span>
                    <span className="text-text-primary">4</span>
                  </p>
                  <p className="flex items-center justify-between border-b border-cream-dark pb-2">
                    <span>Member card</span>
                    <span className="text-text-primary">Issued on entry</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Invitations</span>
                    <span className="text-text-primary">Monthly, limited</span>
                  </p>
                </div>

                <p className="mt-6 text-xs text-text-muted/80 leading-relaxed">
                  Not everyone gets an invitation.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
