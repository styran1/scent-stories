"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/ProductCard";
import { Check } from "lucide-react";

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
    imageSrc: "/images/products/chapters-box-open.png",
    badgeColor: "bg-coral/10 text-coral",
    href: "/product/chapters-box",
  },
];

const comparisonFeatures = [
  { feature: "Personalized chapter titles", single: true, chapters3: true, chapters5: true },
  { feature: "Date engraving per bottle", single: true, chapters3: true, chapters5: true },
  { feature: "Custom chapter icons", single: false, chapters3: true, chapters5: true },
  { feature: "Walnut book box", single: false, chapters3: true, chapters5: true },
  { feature: "Suede-lined compartments", single: false, chapters3: true, chapters5: true },
  { feature: "Brass corner fittings", single: false, chapters3: true, chapters5: true },
  { feature: "Leather spine", single: false, chapters3: false, chapters5: true },
  { feature: "Table of contents panel", single: false, chapters3: true, chapters5: true },
  { feature: "Digital preview before production", single: false, chapters3: true, chapters5: true },
  { feature: "Complimentary consultation", single: false, chapters3: true, chapters5: true },
];

export function ProductOverviewContent() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
              The Collection
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold">
              Choose the format
              <br />
              <span className="text-brass">that fits your story</span>
            </h1>
            <p className="mt-6 text-cream/50 max-w-2xl mx-auto">
              From a single chapter to a full memoir — every product is made to
              order, personalized to your story, and crafted to last.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {products.map((product, index) => (
              <AnimatedSection key={product.name} delay={index * 0.15}>
                <ProductCard {...product} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Compare"
            subtitle="See what's included in each tier"
          />

          <AnimatedSection>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-cream-dark">
                    <th className="py-4 px-4 text-left font-serif text-text-primary">
                      Feature
                    </th>
                    <th className="py-4 px-4 text-center font-serif text-text-primary">
                      Single Chapter
                    </th>
                    <th className="py-4 px-4 text-center font-serif text-text-primary text-brass">
                      Chapters Box
                    </th>
                    <th className="py-4 px-4 text-center font-serif text-text-primary">
                      Extended
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row) => (
                    <tr key={row.feature} className="border-b border-cream-dark/50">
                      <td className="py-3 px-4 text-text-secondary">
                        {row.feature}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {row.single ? (
                          <Check className="mx-auto text-sage" size={18} />
                        ) : (
                          <span className="text-cream-dark">—</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center bg-brass/5">
                        {row.chapters3 ? (
                          <Check className="mx-auto text-brass" size={18} />
                        ) : (
                          <span className="text-cream-dark">—</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {row.chapters5 ? (
                          <Check className="mx-auto text-sage" size={18} />
                        ) : (
                          <span className="text-cream-dark">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="mt-12 text-center">
            <p className="text-text-muted text-sm mb-6">
              Not sure which is right for you?
            </p>
            <Link href="/book-consultation">
              <Button variant="secondary" size="lg">
                Book a Free Consultation
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
