import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { GuessForm } from "@/components/cipher/GuessForm";
import { getEdition } from "@/lib/cipher-editions";

interface PageProps {
  params: Promise<{ edition: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { edition: slug } = await params;
  const edition = getEdition(slug);
  return {
    title: edition ? `Decode Cipher ${String(edition.number).padStart(3, "0")}` : "Not found",
  };
}

export default async function DecodePage({ params }: PageProps) {
  const { edition: slug } = await params;
  const edition = getEdition(slug);
  if (!edition) notFound();

  return (
    <section className="py-16 md:py-24 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/cipher/${edition.slug}`}
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft size={14} /> Back to the edition
        </Link>

        <p className="mt-8 text-brass text-xs uppercase tracking-[0.3em]">
          Cipher {String(edition.number).padStart(3, "0")}
        </p>
        <h1 className="mt-3 font-serif text-3xl md:text-4xl text-text-primary font-semibold">
          Write your reading
        </h1>
        <p className="mt-3 text-text-muted leading-relaxed max-w-xl">
          Read the three clues again. Do not open the sealed card yet. Write what
          you smell and what you think each clue means.
        </p>

        <div className="mt-8">
          <GuessForm edition={edition} />
        </div>
      </div>
    </section>
  );
}
