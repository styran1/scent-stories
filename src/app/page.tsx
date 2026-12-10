import { Hero } from "@/components/home/Hero";
import { ConceptStrip } from "@/components/home/ConceptStrip";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { CipherTeaser } from "@/components/home/CipherTeaser";
import { SocietyTeaser } from "@/components/home/SocietyTeaser";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { AddChapterTeaser } from "@/components/home/AddChapterTeaser";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ConceptStrip />
      <ProductShowcase />
      <CipherTeaser />
      <SocietyTeaser />
      <HowItWorks />
      <Testimonials />
      <AddChapterTeaser />
      <NewsletterCTA />
    </>
  );
}
