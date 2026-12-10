"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";
import { CipherSymbol } from "@/components/cipher/CipherSymbol";
import { formatINR, getEdition } from "@/lib/cipher-editions";

const edition = getEdition("cipher-001");

const points = [
  "No name on the bottle. No notes on the box.",
  "A coded story, three clues and a sealed answer card.",
  "Wear it, read it, then open the answer.",
];

export function CipherTeaser() {
  if (!edition) return null;

  return (
    <section className="pt-16 md:pt-20 pb-4 md:pb-6 bg-cream-dark/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="bg-charcoal text-cream rounded-2xl border border-brass/20 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: story */}
              <div className="p-6 sm:p-8 lg:p-12 flex flex-col">
                <p className="text-brass text-[10px] uppercase tracking-[0.3em]">
                  Scent Cipher
                </p>
                <h3 className="mt-4 font-serif text-3xl md:text-4xl leading-tight">
                  A perfume you have to decode
                </h3>
                <p className="mt-4 text-cream/50 leading-relaxed">
                  A fragrance sold as a mystery, not as a fragrance. Only
                  symbols, a coded story and three clues.
                </p>

                <ul className="mt-6 space-y-3">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-cream/60 leading-relaxed"
                    >
                      <span className="mt-2 w-1 h-1 rounded-full bg-brass shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link href="/cipher">
                    <Button variant="primary" className="w-full sm:w-auto">
                      Enter the Cipher
                    </Button>
                  </Link>
                  <Link href={`/cipher/${edition.slug}`}>
                    <Button
                      variant="secondary"
                      className="w-full sm:w-auto border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
                    >
                      Cipher 001
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right: edition card */}
              <div className="border-t lg:border-t-0 lg:border-l border-brass/15 bg-charcoal-light p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center justify-between">
                  <p className="text-brass/70 text-[10px] uppercase tracking-[0.3em]">
                    Edition 001
                  </p>
                  <p className="text-cream/40 text-[10px] uppercase tracking-[0.2em]">
                    Available
                  </p>
                </div>

                <p className="mt-4 font-serif text-2xl md:text-3xl">
                  {edition.title}
                </p>

                <div className="mt-5 flex items-center gap-3 text-brass">
                  {edition.symbols.map((symbol) => (
                    <CipherSymbol key={symbol} symbol={symbol} size={26} />
                  ))}
                </div>

                <div className="mt-6 space-y-2 text-sm text-cream/50">
                  <p className="flex items-center justify-between border-b border-cream/10 pb-2">
                    <span>Sealed box</span>
                    <span className="text-cream/70">60 made</span>
                  </p>
                  <p className="flex items-center justify-between border-b border-cream/10 pb-2">
                    <span>Clues inside</span>
                    <span className="text-cream/70">3</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Price</span>
                    <span className="text-cream/70">
                      {formatINR(edition.price)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
