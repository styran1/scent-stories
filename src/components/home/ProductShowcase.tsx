"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";

const products = [
  {
    name: "Single Chapter",
    tagline: "One moment, one scent",
    description:
      "Begin with a single milestone. A beautifully bottled fragrance that captures one defining chapter of your story.",
    price: "₹4,999",
    material: "Smoked amber glass, brass cap",
    badge: "Entry",
    badgeColor: "bg-sage/10 text-sage",
    href: "/product/single-chapter",
    imageSrc: "/images/products/single-bottle.png",
  },
  {
    name: "Chapters Box",
    tagline: "Past, Present & Future",
    description:
      "Our signature three-chapter collection. A walnut book box housing three perfumes, each telling a different chapter.",
    price: "₹14,999",
    material: "Walnut box, brass fittings, suede lining",
    badge: "Signature",
    badgeColor: "bg-brass/10 text-brass-dark",
    href: "/product/chapters-box",
    featured: true,
    imageSrc: "/images/products/chapters-box-closed.png",
  },
  {
    name: "Chapters Box — Extended",
    tagline: "Your complete story",
    description:
      "Five chapters for a richer narrative. The full memoir in fragrance — with personalized engraving on every bottle.",
    price: "₹24,999 onwards",
    material: "Walnut box, brass fittings, leather spine",
    badge: "Premium",
    badgeColor: "bg-coral/10 text-coral",
    href: "/product/chapters-box",
    imageSrc: "/images/products/chapters-box-open.png",
  },
];

export function ProductShowcase() {
  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="The Collection"
          subtitle="Choose the format that fits your story"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <AnimatedSection key={product.name} delay={index * 0.15}>
              <ProductCard {...product} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
