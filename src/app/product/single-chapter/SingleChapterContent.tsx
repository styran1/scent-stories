"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { GraduationCap, Baby, Heart, Calendar, Star, ArrowRight } from "lucide-react";

const occasions = [
  { icon: GraduationCap, title: "Graduation", description: "Capture the smell of late-night study sessions, campus walks, and new beginnings." },
  { icon: Baby, title: "New Baby", description: "A fragrance that holds the warmth of those first sleepless, magical nights." },
  { icon: Heart, title: "First Date", description: "The nervous excitement of a first meeting, bottled forever." },
  { icon: Calendar, title: "Birthday", description: "Mark another year with a scent that captures who you are right now." },
  { icon: Star, title: "Personal Milestone", description: "New job, new city, overcoming something hard. Any moment worth remembering." },
];

export function SingleChapterContent() {
  return (
    <>
      <section className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">Entry Collection</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">One moment,<br /><span className="text-brass">one scent</span></h1>
              <p className="mt-6 text-cream/50 leading-relaxed max-w-lg">Begin with a single chapter. A beautifully crafted perfume bottle that captures one defining moment — engraved with its title and date, ready to be displayed and treasured.</p>
              <div className="mt-8"><Link href="/build-your-story"><Button variant="primary" size="lg">Choose Your Chapter</Button></Link></div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <div className="flex justify-center">
                <Image src="/images/products/single-bottle.png" alt="Single Chapter Bottle" width={400} height={500} className="rounded-2xl shadow-2xl object-contain max-h-[500px]" priority />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="A Chapter in Your Hands" subtitle="Smoked amber glass, faceted brass cap, engraved base" />
          <AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div><p className="font-serif text-2xl font-semibold text-text-primary">50ml</p><p className="text-text-muted text-sm mt-1">Premium fragrance</p></div>
              <div><p className="font-serif text-2xl font-semibold text-text-primary">₹4,999</p><p className="text-text-muted text-sm mt-1">Starting price</p></div>
              <div><p className="font-serif text-2xl font-semibold text-text-primary">2 weeks</p><p className="text-text-muted text-sm mt-1">Made to order</p></div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Perfect For" subtitle="Any milestone worth remembering" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {occasions.map((occasion, index) => (
              <AnimatedSection key={occasion.title} delay={index * 0.1}>
                <div className="bg-warm-white rounded-xl p-6 border border-cream-dark/50 hover:shadow-md hover:border-brass/20 transition-all duration-300">
                  <occasion.icon className="text-brass mb-3" size={24} />
                  <h3 className="font-serif text-lg font-semibold text-text-primary">{occasion.title}</h3>
                  <p className="mt-2 text-text-muted text-sm leading-relaxed">{occasion.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.3} className="mt-16">
            <div className="bg-charcoal rounded-2xl p-8 md:p-12 text-center">
              <p className="text-brass text-xs uppercase tracking-[0.3em] mb-3">Ready for more?</p>
              <h3 className="font-serif text-2xl md:text-3xl text-cream font-semibold">Start with one chapter, add more later</h3>
              <p className="mt-3 text-cream/50 max-w-lg mx-auto text-sm">Begin with a Single Chapter, then expand into a full Chapters Box through our Add a Chapter service.</p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/product/chapters-box"><Button variant="primary" size="md">See the Chapters Box <ArrowRight size={16} /></Button></Link>
                <Link href="/build-your-story"><Button variant="secondary" size="md" className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream">Build Your Story</Button></Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
