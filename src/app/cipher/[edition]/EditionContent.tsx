"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";
import { CipherClueCard } from "@/components/cipher/CipherClueCard";
import { formatINR, statusLabel, type CipherEdition } from "@/lib/cipher-editions";
import { ArrowLeft, Lock, Package } from "lucide-react";

export function EditionContent({ edition }: { edition: CipherEdition }) {
  const available = edition.status === "available";

  return (
    <>
      <section className="py-16 md:py-24 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/cipher"
            className="inline-flex items-center gap-2 text-sm text-cream/50 hover:text-brass transition-colors"
          >
            <ArrowLeft size={14} /> All editions
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <p className="text-brass text-xs uppercase tracking-[0.3em]">
                Cipher {String(edition.number).padStart(3, "0")}
              </p>
              <h1 className="mt-3 font-serif text-4xl md:text-5xl lg:text-6xl font-semibold">
                {edition.title}
              </h1>
              <p className="mt-6 text-cream/50 leading-relaxed max-w-xl">
                {edition.codedStory}
              </p>

              <div className="mt-8 flex items-center gap-6">
                <span className="font-serif text-3xl text-brass">
                  {formatINR(edition.price)}
                </span>
                <span className="text-xs uppercase tracking-wider text-cream/50">
                  {statusLabel[edition.status]}
                  {available && edition.stock > 0 && ` · ${edition.stock} bottles`}
                </span>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/book-consultation">
                  <Button variant="primary" size="lg" disabled={!available}>
                    {available ? "Order this edition" : "Join the waitlist"}
                  </Button>
                </Link>
                <Link href={`/cipher/${edition.slug}/decode`}>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
                  >
                    Submit your guess
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative aspect-[3/2] rounded-2xl overflow-hidden border border-brass/20">
                <Image
                  src="/images/cipher/cipher-bottle.jpg"
                  alt={`Cipher ${String(edition.number).padStart(3, "0")} bottle`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CipherClueCard edition={edition} />

          <AnimatedSection delay={0.1} className="mt-12">
            <div className="bg-warm-white rounded-2xl border border-cream-dark p-6 md:p-8">
              <div className="flex items-center gap-3">
                <Package className="text-brass" size={20} />
                <h2 className="font-serif text-xl text-text-primary">What is in the box</h2>
              </div>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-secondary">
                <li>One 50 ml bottle, blank label</li>
                <li>One decoding card with the symbol key</li>
                <li>One coded story card</li>
                <li>One sealed answer card with the reveal code</li>
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15} className="mt-6">
            <div className="bg-warm-white rounded-2xl border border-cream-dark p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Lock className="text-brass mt-0.5" size={20} />
                <div>
                  <h2 className="font-serif text-xl text-text-primary">
                    Already have it?
                  </h2>
                  <p className="mt-1 text-sm text-text-muted">
                    Write your three answers. The reveal opens after you seal them.
                  </p>
                </div>
              </div>
              <Link href={`/cipher/${edition.slug}/decode`}>
                <Button variant="primary">Submit your guess</Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
