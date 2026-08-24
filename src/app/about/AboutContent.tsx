"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { BrassDivider } from "@/components/shared/BrassDivider";

export function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-32 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
              Why scents
              <br />
              <span className="text-brass">&amp; stories</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="prose-custom">
              <p className="text-lg md:text-xl text-text-secondary leading-relaxed font-serif italic">
                &ldquo;A smell, once experienced, is never forgotten. It is the
                sense most closely linked to memory, most faithful to emotion. We
                believe that if you could bottle the scent of your life&apos;s most
                important chapters, you&apos;d hold something more precious than any
                photograph.&rdquo;
              </p>

              <BrassDivider className="my-10" width="lg" />

              <p className="text-text-secondary leading-relaxed">
                Scent Stories was born from a simple observation: we preserve our
                memories in photographs, journals, and playlists — but we never
                capture their scent. The smell of a childhood kitchen, the salt
                air of a first trip abroad, the warm vanilla of a wedding
                reception. These are the invisible threads of our stories.
              </p>

              <p className="mt-4 text-text-secondary leading-relaxed">
                We set out to change that. Not with ordinary perfume, but with a
                new format entirely: a personalized collection where each bottle
                represents a chapter of your life, crafted from the emotions and
                imagery of your most meaningful moments.
              </p>

              <p className="mt-4 text-text-secondary leading-relaxed">
                Every Chapters Box is a physical memoir — a walnut book box that
                opens to reveal your story in fragrance. Each bottle is engraved
                with its chapter title and date, so you can return to any moment
                with a single spritz.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What We Believe"
            subtitle="The principles behind every bottle we craft"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Stories Over Scents",
                description:
                  "We don't start with fragrance families. We start with your life. The scent is a byproduct of the story.",
              },
              {
                title: "Made, Not Manufactured",
                description:
                  "Every box is assembled by hand. Every label is typeset individually. There are no assembly lines — only artisans.",
              },
              {
                title: "Heirloom Quality",
                description:
                  "Our boxes are built to last decades. Real wood, real brass, real leather. Materials that age beautifully.",
              },
              {
                title: "Personal, Private, Yours",
                description:
                  "Your story belongs to you. We never resell formulations, reuse chapter names, or share your story with anyone.",
              },
            ].map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <div className="p-6 rounded-xl bg-warm-white border border-cream-dark/50">
                  <h3 className="font-serif text-xl font-semibold text-text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-text-muted text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-20 md:py-28 bg-charcoal text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-center">
              The Craft
            </h2>
            <div className="mx-auto mt-4 h-[1px] w-20 brass-gradient" />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
              <div>
                <p className="text-brass text-xs uppercase tracking-wider mb-2">
                  Materials
                </p>
                <p className="text-cream/60 text-sm leading-relaxed">
                  American walnut, solid brass hardware, Italian suede lining,
                  and smoked amber glass. Every material is chosen for beauty
                  and longevity.
                </p>
              </div>
              <div>
                <p className="text-brass text-xs uppercase tracking-wider mb-2">
                  Fragrances
                </p>
                <p className="text-cream/60 text-sm leading-relaxed">
                  Composed by independent fragrance artisans using high-concentration
                  botanical and synthetic ingredients. Long-lasting, skin-safe, and
                  uniquely yours.
                </p>
              </div>
              <div>
                <p className="text-brass text-xs uppercase tracking-wider mb-2">
                  Engraving
                </p>
                <p className="text-cream/60 text-sm leading-relaxed">
                  Each brass nameplate is laser-engraved with your chapter title,
                  date, and icon. Fonts are selected to complement the overall
                  book-box aesthetic.
                </p>
              </div>
              <div>
                <p className="text-brass text-xs uppercase tracking-wider mb-2">
                  Packaging
                </p>
                <p className="text-cream/60 text-sm leading-relaxed">
                  Shipped in a protective keepsake sleeve with a numbered
                  certificate of authenticity. Gift wrapping and handwritten notes
                  available.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-text-primary">
              Ready to tell your story?
            </h2>
            <p className="mt-4 text-text-muted max-w-md mx-auto">
              Whether it&apos;s your story or someone else&apos;s, we&apos;re here to help you capture it.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/build-your-story">
                <Button variant="primary" size="lg">
                  Build Your Story
                </Button>
              </Link>
              <Link href="/book-consultation">
                <Button variant="secondary" size="lg">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
