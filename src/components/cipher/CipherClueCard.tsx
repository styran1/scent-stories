import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CipherSymbol } from "./CipherSymbol";
import type { CipherEdition } from "@/lib/cipher-editions";

interface CipherClueCardProps {
  edition: CipherEdition;
  showAnswers?: boolean;
}

export function CipherClueCard({ edition, showAnswers = false }: CipherClueCardProps) {
  return (
    <AnimatedSection>
      <div className="relative bg-charcoal text-cream rounded-2xl border border-brass/20 p-8 md:p-12 overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <p className="text-brass text-xs uppercase tracking-[0.3em]">
              Cipher {String(edition.number).padStart(3, "0")}
            </p>
            <div className="flex items-center gap-4 text-brass/70">
              {edition.symbols.map((symbol) => (
                <CipherSymbol key={symbol} symbol={symbol} size={28} />
              ))}
            </div>
          </div>

          <p className="mt-6 font-serif text-lg md:text-xl leading-relaxed text-cream/80 italic">
            {edition.codedStory}
          </p>

          <div className="mt-8 h-[1px] w-full bg-cream/10" />

          <ol className="mt-8 space-y-5">
            {edition.clues.map((clue, index) => (
              <li key={clue} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full border border-brass/40 text-brass text-xs flex items-center justify-center">
                  {index + 1}
                </span>
                <div>
                  <p className="text-cream/80 leading-relaxed">{clue}</p>
                  {showAnswers && edition.answers[index] && (
                    <p className="mt-1 text-brass text-sm">
                      {edition.answers[index]}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AnimatedSection>
  );
}
