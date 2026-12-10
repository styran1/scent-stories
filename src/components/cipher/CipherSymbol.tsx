import type { CipherSymbolKey } from "@/lib/cipher-editions";
import { cn } from "@/lib/utils";

interface CipherSymbolProps {
  symbol: CipherSymbolKey;
  className?: string;
  size?: number;
}

export function CipherSymbol({ symbol, className, size = 40 }: CipherSymbolProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {symbol === "circle" && (
        <>
          <circle cx="20" cy="20" r="13" />
          <circle cx="20" cy="20" r="3" fill="currentColor" stroke="none" />
        </>
      )}
      {symbol === "flame" && (
        <>
          <path d="M20 6c5 6 8 10 8 15a8 8 0 0 1-16 0c0-3 1.5-5.5 3.5-8 0.8 2.5 2.3 4 4 4.5-0.5-4 0-7.5 0.5-11.5z" />
          <path d="M20 34v1" />
        </>
      )}
      {symbol === "seed" && (
        <>
          <path d="M20 32c0-9 3-15 11-19-2 10-5 16-11 19z" />
          <path d="M20 20v14" />
          <path d="M8 31h24" />
        </>
      )}
      {symbol === "wave" && (
        <>
          <path d="M6 16c3-4 6-4 9 0s6 4 9 0 6-4 10 0" />
          <path d="M6 24c3-4 6-4 9 0s6 4 9 0 6-4 10 0" />
        </>
      )}
      {symbol === "eye" && (
        <>
          <path d="M5 20c5-7 10-10 15-10s10 3 15 10c-5 7-10 10-15 10S10 27 5 20z" />
          <circle cx="20" cy="20" r="4.5" />
          <path d="M20 4v3M20 33v3" />
        </>
      )}
      {symbol === "key" && (
        <>
          <circle cx="13" cy="20" r="6" />
          <path d="M19 20h15M28 20v6M33 20v4" />
        </>
      )}
    </svg>
  );
}
