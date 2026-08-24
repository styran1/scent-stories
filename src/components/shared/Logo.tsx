import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export function Logo({ className, light = false }: LogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-1", className)}>
      <span className={cn("font-serif text-lg md:text-xl tracking-[0.2em] uppercase font-semibold", light ? "text-cream" : "text-text-primary")}>Scent Stories</span>
    </Link>
  );
}
