import Link from "next/link";
import { CipherSymbol } from "./CipherSymbol";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatINR, statusLabel, type CipherEdition } from "@/lib/cipher-editions";

const statusStyles: Record<CipherEdition["status"], string> = {
  available: "bg-sage/10 text-sage",
  coming: "bg-brass/10 text-brass-dark",
  sold_out: "bg-coral/10 text-coral",
};

export function EditionCard({ edition }: { edition: CipherEdition }) {
  const available = edition.status === "available";

  return (
    <div
      className={cn(
        "h-full flex flex-col bg-warm-white rounded-xl border border-cream-dark/60 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
        available && "border-brass/40 ring-1 ring-brass/20"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-serif text-3xl text-text-primary">
            {String(edition.number).padStart(3, "0")}
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-text-muted mt-1">
            {edition.title}
          </p>
        </div>
        <span
          className={cn(
            "px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider",
            statusStyles[edition.status]
          )}
        >
          {statusLabel[edition.status]}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-3 text-brass/70">
        {edition.symbols.slice(0, 4).map((symbol) => (
          <CipherSymbol key={symbol} symbol={symbol} size={24} />
        ))}
      </div>

      <p className="mt-4 text-sm text-text-muted leading-relaxed flex-1 line-clamp-3">
        {edition.clues[0]} {edition.clues[1]}
      </p>

      <div className="mt-6 pt-4 border-t border-cream-dark flex items-center justify-between">
        <span className="font-serif text-lg text-text-primary">
          {formatINR(edition.price)}
        </span>
        <Link href={`/cipher/${edition.slug}`}>
          <Button variant={available ? "primary" : "secondary"} size="sm">
            {available ? "Open" : "Preview"}
          </Button>
        </Link>
      </div>
    </div>
  );
}
