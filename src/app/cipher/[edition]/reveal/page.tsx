import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CipherSymbol } from "@/components/cipher/CipherSymbol";
import { Button } from "@/components/ui/button";
import { cipherEditions, getEdition } from "@/lib/cipher-editions";

interface PageProps {
  params: Promise<{ edition: string }>;
  searchParams: Promise<{ code?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { edition: slug } = await params;
  const edition = getEdition(slug);
  return {
    title: edition ? `Reveal — Cipher ${String(edition.number).padStart(3, "0")}` : "Not found",
  };
}

export default async function RevealPage({ params, searchParams }: PageProps) {
  const { edition: slug } = await params;
  const { code } = await searchParams;
  const edition = getEdition(slug);
  if (!edition) notFound();

  const unlocked = code?.trim().toUpperCase() === edition.revealCode;
  const next = cipherEditions.find((item) => item.number === edition.number + 1);

  if (!unlocked) {
    return (
      <section className="py-24 md:py-32 bg-cream min-h-[60vh]">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="mx-auto w-14 h-14 rounded-full border border-brass/40 flex items-center justify-center text-brass">
            <Lock size={22} />
          </div>
          <h1 className="mt-6 font-serif text-3xl text-text-primary font-semibold">
            This answer is still sealed
          </h1>
          <p className="mt-3 text-text-muted leading-relaxed">
            The reveal needs the code from the sealed answer card, or your guess.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={`/cipher/${edition.slug}/decode`}>
              <Button variant="primary">Submit your guess</Button>
            </Link>
            <Link href={`/cipher/${edition.slug}`}>
              <Button variant="secondary">Back to the edition</Button>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 bg-charcoal text-cream relative overflow-hidden min-h-[60vh]">
      <div className="absolute inset-0 book-texture opacity-10" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/cipher/${edition.slug}`}
          className="inline-flex items-center gap-2 text-sm text-cream/50 hover:text-brass transition-colors"
        >
          <ArrowLeft size={14} /> Back to the edition
        </Link>

        <AnimatedSection className="mt-10">
          <p className="text-brass text-xs uppercase tracking-[0.3em]">The answer</p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-semibold">
            {edition.title}
          </h1>
          <div className="mt-6 flex items-center gap-4 text-brass/70">
            {edition.symbols.map((symbol) => (
              <CipherSymbol key={symbol} symbol={symbol} size={30} />
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-10">
          <h2 className="font-serif text-xl text-cream">The notes</h2>
          <ul className="mt-4 space-y-3">
            {edition.notes.map((note, index) => (
              <li key={note} className="flex gap-4">
                <span className="text-brass font-serif">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-cream/70 leading-relaxed">{note}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="mt-10">
          <h2 className="font-serif text-xl text-cream">The answers to the clues</h2>
          <ul className="mt-4 space-y-2">
            {edition.answers.map((answer, index) => (
              <li key={answer} className="text-cream/70">
                <span className="text-cream/40">Clue {index + 1}:</span> {answer}
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="mt-10 border-t border-cream/10 pt-8">
          <h2 className="font-serif text-xl text-cream">The inspiration</h2>
          <p className="mt-3 text-cream/50 leading-relaxed">{edition.inspiration}</p>
        </AnimatedSection>

        <AnimatedSection delay={0.25} className="mt-10">
          {next ? (
            <Link href={`/cipher/${next.slug}`}>
              <Button variant="secondary" className="border-brass text-brass hover:bg-brass hover:text-charcoal">
                See Cipher {String(next.number).padStart(3, "0")}
              </Button>
            </Link>
          ) : (
            <Link href="/cipher">
              <Button variant="secondary" className="border-brass text-brass hover:bg-brass hover:text-charcoal">
                All editions
              </Button>
            </Link>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
