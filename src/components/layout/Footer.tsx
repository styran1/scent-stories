"use client";
import Link from "next/link";
import { Mail, Instagram, MapPin, Phone } from "lucide-react";

const productLinks = [
  { href: "/product/chapters-box", label: "Chapters Box" },
  { href: "/product/single-chapter", label: "Single Chapter" },
  { href: "/product", label: "All Products" },
  { href: "/gift", label: "Gift a Story" },
];

const companyLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/book-consultation", label: "Consultation" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      {/* Newsletter Section */}
      <div className="border-b border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-serif text-2xl md:text-3xl text-cream mb-3">
              Begin Your Story
            </h3>
            <p className="text-cream/60 mb-6">
              Join us for early access, scent guides, and stories worth wearing.
            </p>
            <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 min-w-0 h-12 px-4 rounded-lg bg-charcoal-light border border-cream/20 text-cream placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-brass text-sm"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-lg bg-brass text-charcoal font-medium text-sm hover:bg-brass-light transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="font-serif text-lg tracking-[0.2em] uppercase text-cream font-semibold">
              Scent Stories
            </span>
            <p className="mt-3 text-sm text-cream/50 leading-relaxed">
              Every chapter has a scent. A personalized perfume collection that tells your life story.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-cream/40 hover:text-brass transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-cream/40 hover:text-brass transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-medium text-cream text-sm uppercase tracking-wider mb-4">
              Collection
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/50 hover:text-brass transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium text-cream text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/50 hover:text-brass transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium text-cream text-sm uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-cream/50">
                <Mail size={14} className="text-brass" />
                hello@scentstories.com
              </li>
              <li className="flex items-center gap-2 text-sm text-cream/50">
                <Phone size={14} className="text-brass" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-2 text-sm text-cream/50">
                <MapPin size={14} className="text-brass mt-0.5" />
                <span>Artisan Workshop<br />New York, NY</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-cream/30">
              © {new Date().getFullYear()} Scent Stories. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="text-xs text-cream/30 hover:text-cream/50 transition-colors">Privacy</Link>
              <Link href="/terms" className="text-xs text-cream/30 hover:text-cream/50 transition-colors">Terms</Link>
              <Link href="/shipping" className="text-xs text-cream/30 hover:text-cream/50 transition-colors">Shipping</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
