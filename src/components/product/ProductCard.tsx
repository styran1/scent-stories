"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  tagline: string;
  description: string;
  price: string;
  material: string;
  badge: string;
  badgeColor: string;
  href: string;
  featured?: boolean;
  imageSrc: string;
}

export function ProductCard({
  name,
  tagline,
  description,
  price,
  material,
  badge,
  badgeColor,
  href,
  featured,
  imageSrc,
}: ProductCardProps) {
  return (
    <Link href={href} className="block h-full">
      <Card
        className={cn(
          "relative h-full flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden",
          featured && "border-brass/40 ring-1 ring-brass/20"
        )}
      >
        {/* Image area */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-cream-dark to-cream flex items-center justify-center overflow-hidden">
          <Image
            src={imageSrc}
            alt={name}
            width={400}
            height={300}
            className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span
              className={cn(
                "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm",
                badgeColor
              )}
            >
              {badge}
            </span>
          </div>
        </div>

        <CardContent className="flex-1 flex flex-col p-5 sm:p-6">
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-text-primary">
            {name}
          </h3>
          <p className="text-brass text-sm font-medium mt-1">{tagline}</p>
          <p className="mt-3 text-text-muted text-sm leading-relaxed flex-1">
            {description}
          </p>

          <div className="mt-4 pt-4 border-t border-cream-dark">
            <div className="flex items-baseline justify-between mb-4">
              <span className="font-serif text-lg font-semibold text-text-primary">
                {price}
              </span>
              <span className="text-xs text-text-muted">{material}</span>
            </div>
            <Button
              variant={featured ? "primary" : "secondary"}
              className="w-full"
            >
              Learn More
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
