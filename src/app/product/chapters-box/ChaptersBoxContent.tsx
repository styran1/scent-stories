"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Palette, Gem, PenLine, Eye, Leaf, Shield } from "lucide-react";

const features = [
  { icon: Palette, title: "Personalized Engraving", description: "Each chapter gets its own engraved brass nameplate — title, date, and a custom icon that represents your moment." },
  { icon: Gem, title: "Premium Materials", description: "Real walnut wood, brass corner fittings, suede-lined compartments. Built to be displayed, not stored away." },
  { icon: PenLine, title: "Chapter Icons", description: "Choose from a curated set of chapter icons — sun, compass, infinity, heart — or request a custom design." },
  { icon: Eye, title: "Digital Preview", description: "See your personalized box before it's crafted. We send a detailed mockup for your approval." },
  { icon: Leaf, title: "Crafted to Order", description: "Every box is made specifically for you. No templates, no mass production — just your story, bottled." },
  { icon: Shield, title: "Keepsake Quality", description: "Designed to last decades. The box becomes an heirloom; refills are available through our Add a Chapter service." },
];

const tiers = [
  {
    name: "Three Chapters", subtitle: "Past, Present & Future", price: "₹14,999", materials: "Walnut, brass fittings, suede lining",
    features: ["3 personalized perfume bottles", "Walnut book box with table of contents", "Brass corner fittings", "Suede-lined compartments", "Chapter engravings (title + date)", "3 chapter icons", "Digital preview", "Complimentary consultation"],
  },
  {
    name: "Five Chapters", subtitle: "Your Complete Story", price: "₹24,999 onwards", materials: "Walnut, leather spine, brass fittings", featured: true,
    features: ["5 personalized perfume bottles", "Walnut book box with leather spine", "Brass corner fittings + clasp", "Suede-lined compartments", "Chapter engravings (title + date + icon)", "5 chapter icons", "Digital preview", "Complimentary consultation", "Priority production"],
  },
];

export function ChaptersBoxContent() {
  return (
    <>
      <section className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">Signature Collection</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">The Chapters<br /><span className="text-brass">Box</span></h1>
              <p className="mt-6 text-cream/50 leading-relaxed max-w-lg">A walnut book box that opens to reveal your life in fragrance. Each chapter — a milestone. Each bottle — a memory. This is not perfume. This is a memoir.</p>
              <div className="mt-8 flex gap-4">
                <Link href="/build-your-story"><Button variant="primary" size="lg">Build Your Chapters</Button></Link>
                <Link href="/book-consultation"><Button variant="secondary" size="lg" className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream">Book Consultation</Button></Link>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <div className="relative max-w-md mx-auto">
                <Image src="/images/products/chapters-box-closed.png" alt="Chapters Box - Closed" width={600} height={450} className="rounded-2xl shadow-2xl object-contain" priority />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What's Inside" subtitle="Open the book. Discover your chapters." />
          <AnimatedSection>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/products/chapters-box-open.png" alt="Chapters Box - Open Interior" width={1000} height={600} className="w-full object-contain" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What Makes It Special" subtitle="Every detail is designed to honor your story" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.1}>
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-brass/10 flex items-center justify-center"><feature.icon className="text-brass" size={20} /></div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-text-primary">{feature.title}</h3>
                    <p className="mt-1 text-text-muted text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Choose Your Edition" subtitle="Three chapters or five — both are beautiful stories" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tiers.map((tier, index) => (
              <AnimatedSection key={tier.name} delay={index * 0.15}>
                <Card className={cn("h-full flex flex-col", tier.featured && "border-brass/40 ring-2 ring-brass/20")}>
                  <CardContent className="p-8 flex flex-col h-full">
                    {tier.featured && <span className="self-start px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider bg-brass/10 text-brass-dark mb-4">Most Popular</span>}
                    <h3 className="font-serif text-2xl font-semibold text-text-primary">{tier.name}</h3>
                    <p className="text-brass text-sm font-medium mt-1">{tier.subtitle}</p>
                    <p className="font-serif text-3xl font-semibold text-text-primary mt-4">{tier.price}</p>
                    <p className="text-text-muted text-xs mt-1">{tier.materials}</p>
                    <ul className="mt-6 space-y-3 flex-1">
                      {tier.features.map((f) => (<li key={f} className="flex items-start gap-2 text-sm text-text-secondary"><span className="text-brass mt-0.5">✓</span>{f}</li>))}
                    </ul>
                    <Link href="/build-your-story" className="mt-8 block"><Button variant={tier.featured ? "primary" : "secondary"} size="lg" className="w-full">Build This Edition</Button></Link>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
