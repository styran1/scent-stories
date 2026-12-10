"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { EditionCard } from "@/components/cipher/EditionCard";
import { CipherClueCard } from "@/components/cipher/CipherClueCard";
import { CipherDemo } from "@/components/cipher/CipherDemo";
import { cipherEditions } from "@/lib/cipher-editions";
import { Wind, KeyRound, PenLine, Unlock } from "lucide-react";

const steps = [
  {
    icon: Wind,
    title: "Smell",
    description: "Wear it for a day. There is no name and no note list to guide you.",
  },
  {
    icon: KeyRound,
    title: "Decode",
    description: "Read the symbols, the coded story and the three clues on the sleeve.",
  },
  {
    icon: PenLine,
    title: "Guess",
    description: "Write what you smell on the decoding card, one answer for each clue.",
  },
  {
    icon: Unlock,
    title: "Reveal",
    description: "Scan the QR code, or use the sealed card, to open the notes and the inspiration.",
  },
];

const faqs = [
  {
    question: "Is Scent Cipher a blind buy?",
    answer:
      "Yes. The bottle has no name and no notes on it. You buy the mystery, the clues and the reveal, not a known fragrance.",
  },
  {
    question: "Can I return it?",
    answer:
      "Sealed editions can be returned within 7 days of delivery. Once the sleeve is opened, the edition cannot be returned.",
  },
  {
    question: "How hard are the clues?",
    answer:
      "Each edition has three clues. They point to note families, not exact ingredients. Most people get one or two on the first read.",
  },
  {
    question: "When does the answer unlock?",
    answer:
      "As soon as the bottle reaches you. The sealed answer card carries a code, and the reveal page opens with it.",
  },
  {
    question: "Will there be more editions?",
    answer:
      "Yes. Cipher editions are numbered and released in small batches. Each one is made once and not repeated.",
  },
];

export function CipherContent() {
  const first = cipherEditions[0];

  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
                Scent Cipher
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
                A perfume you
                <br />
                have to <span className="text-brass">decode</span>
              </h1>
              <p className="mt-5 font-serif text-lg md:text-xl italic text-brass">
                A fragrance sold as a mystery, not as a fragrance.
              </p>
              <p className="mt-5 text-cream/50 max-w-xl leading-relaxed">
                This is a fragrance puzzle. There is no name on the bottle and no
                notes on the box. Only symbols, a coded story and three clues.
                You discover the scent with your own nose, not with our copy.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href={`/cipher/${first.slug}`}>
                  <Button variant="primary" size="lg">
                    Start with Cipher 001
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
                  >
                    How it works
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative aspect-[3/2] rounded-2xl overflow-hidden border border-brass/20">
                <Image
                  src="/images/cipher/cipher-bottle.jpg"
                  alt="A blank-labelled perfume bottle from the Cipher series"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What arrives */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What is in the box"
            subtitle="A closed box, and everything you need to open it"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              { title: "One mystery fragrance", text: "50 ml, smoked glass, blank label. The scent is inside, not on it." },
              { title: "A scent-decoding card", text: "The symbol key, and a place to write your three answers." },
              { title: "A sealed answer card", text: "The notes, the accords and the inspiration, closed until you open it." },
              { title: "A QR code", text: "Submit your guess and the code opens the full fragrance identity." },
              { title: "A coded scent profile", text: "A set of symbols, a short coded story and three clues. No ingredient names." },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.1}>
                <div className="h-full bg-cream rounded-xl border border-cream-dark p-6">
                  <p className="text-brass text-xs uppercase tracking-[0.25em]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-serif text-lg text-text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="How it works" subtitle="Four steps, one answer" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={step.title} delay={index * 0.1}>
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full border border-brass/40 flex items-center justify-center text-brass">
                      <step.icon size={20} />
                    </div>
                    <span className="font-serif text-text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-lg text-text-primary">{step.title}</h3>
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* The cryptic profile and clues */}
      <section className="py-20 md:py-28 bg-cream-dark/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="The cryptic profile"
            subtitle="Symbols, a coded story and three clues. The answers are not printed here."
          />
          <CipherClueCard edition={first} />
        </div>
      </section>

      {/* Decoder demo */}
      <section className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Try the decoder"
            subtitle="Cipher 001, in front of you. Write your three readings, then break the seal."
            dark
          />
          <AnimatedSection>
            <CipherDemo edition={first} />
          </AnimatedSection>
        </div>
      </section>

      {/* Editions */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="The editions"
            subtitle="Numbered, made once, never repeated"
          />
          <AnimatedSection className="mb-10">
            <div className="rounded-xl border border-cream-dark bg-warm-white p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-brass text-[10px] uppercase tracking-[0.3em]">
                  Your collection
                </p>
                <p className="mt-2 text-sm text-text-muted">
                  Three editions. Solve every one to complete the set.
                </p>
              </div>
              <div className="flex items-center gap-3">
                {cipherEditions.map((edition) => (
                  <div
                    key={edition.slug}
                    className="flex items-center gap-2 rounded-full border border-cream-dark px-3 py-1.5"
                  >
                    <span className="w-2 h-2 rounded-full border border-brass/50 bg-transparent" />
                    <span className="text-xs text-text-muted">
                      {String(edition.number).padStart(3, "0")}
                    </span>
                  </div>
                ))}
                <span className="text-xs text-text-muted whitespace-nowrap">
                  0 of 3 solved
                </span>
              </div>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cipherEditions.map((edition, index) => (
              <AnimatedSection key={edition.slug} delay={index * 0.1}>
                <EditionCard edition={edition} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Questions" />
          <div className="divide-y divide-cream-dark border-y border-cream-dark">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-lg text-text-primary marker:content-none list-none">
                  {faq.question}
                  <span className="text-brass transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-20 md:py-24 bg-charcoal text-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold">
              Start with Cipher 001
            </h2>
            <p className="mt-4 text-cream/50">
              Limited to 60 numbered bottles. One code, one answer.
            </p>
            <div className="mt-8">
              <Link href={`/cipher/${first.slug}`}>
                <Button variant="primary" size="lg">
                  Open the first edition
                </Button>
              </Link>
            </div>
            <p className="mt-8 text-sm text-cream/40">
              Not looking for a puzzle?{" "}
              <Link href="/society" className="text-brass hover:underline">
                Scent Society
              </Link>{" "}
              is a club, not a code. Or go back to{" "}
              <Link href="/product" className="text-brass hover:underline">
                the shop
              </Link>
              .
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
