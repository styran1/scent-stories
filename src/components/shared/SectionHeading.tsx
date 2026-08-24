import { cn } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  dark?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
  titleClassName,
  dark = false,
}: SectionHeadingProps) {
  return (
    <AnimatedSection className={cn("mb-12 md:mb-16", className)}>
      <div className={cn(align === "center" && "text-center")}>
        <h2
          className={cn(
            "font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight",
            dark ? "text-cream" : "text-text-primary",
            titleClassName
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "mt-4 text-lg max-w-2xl mx-auto leading-relaxed",
              dark ? "text-cream/50" : "text-text-muted"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      <div
        className={cn(
          "mt-6 h-[2px] w-16 brass-gradient",
          align === "center" && "mx-auto"
        )}
      />
    </AnimatedSection>
  );
}
