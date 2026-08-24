"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const data = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      { h: "Information We Collect", t: "When you use our website or purchase a product, we may collect personal information such as your name, email address, shipping address, and payment information." },
      { h: "How We Use Your Information", t: "We use your information to process orders, send confirmations, respond to inquiries, and improve our services. Marketing communications are sent only with your consent." },
      { h: "Data Security", t: "We implement industry-standard security measures. All payment transactions are encrypted using SSL technology. We do not store credit card information." },
      { h: "Your Rights", t: "You have the right to access, correct, or delete your personal information at any time. Contact us at hello@scentstories.com." },
      { h: "Cookies", t: "Our website uses cookies to enhance your browsing experience. You can disable cookies through your browser settings." },
    ],
  },
  terms: {
    title: "Terms of Service",
    sections: [
      { h: "Acceptance of Terms", t: "By using the Scent Stories website and services, you agree to be bound by these Terms of Service." },
      { h: "Products & Services", t: "All products are made to order. Due to the personalized nature, we cannot offer refunds on completed orders unless there is a defect." },
      { h: "Pricing & Payment", t: "All prices are in INR. Payment is required at the time of order." },
      { h: "Intellectual Property", t: "All content on this website is the property of Scent Stories and is protected by copyright law." },
      { h: "Governing Law", t: "These terms are governed by the laws of the State of New York." },
    ],
  },
  shipping: {
    title: "Shipping & Returns",
    sections: [
      { h: "Production Time", t: "All products are made to order. Production takes 2-3 weeks. Express production (1 week) is available for an additional cost." },
      { h: "Domestic Shipping", t: "We ship to all 50 US states. Shipping is complimentary on orders over ₹5,000." },
      { h: "Returns & Exchanges", t: "Due to the personalized nature, we cannot accept returns on custom orders. Damaged or defective products can be replaced within 7 days of delivery." },
      { h: "Add a Chapter (Refills)", t: "Refill bottles ship within 1-2 weeks and include a new engraved nameplate matching your existing box." },
    ],
  },
};

export function LegalContent({ type }: { type: "privacy" | "terms" | "shipping" }) {
  const d = data[type];
  return (
    <section className="py-20 md:py-28 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h1 className="font-serif text-3xl md:text-4xl text-text-primary font-semibold text-center">{d.title}</h1>
          <p className="mt-2 text-text-muted text-center text-sm">Last updated: August 2026</p>
          <div className="mt-10 space-y-8">
            {d.sections.map((s) => (
              <div key={s.h}>
                <h2 className="font-serif text-xl font-semibold text-text-primary mb-2">{s.h}</h2>
                <p className="text-text-secondary text-sm leading-relaxed">{s.t}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center"><Link href="/" className="text-brass text-sm hover:text-brass-dark transition-colors">← Back to Home</Link></div>
        </AnimatedSection>
      </div>
    </section>
  );
}
