"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EmailVerification } from "@/components/ui/email-verification";
import { Mail, Instagram, MapPin, Clock, CheckCircle } from "lucide-react";

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailVerified) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-24 bg-charcoal text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold">
              Get in Touch
            </h1>
            <p className="mt-4 text-cream/50 max-w-lg mx-auto">
              Questions, custom requests, press, or just want to say hello.
              We&apos;d love to hear from you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <AnimatedSection className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-text-primary mb-4">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <a
                      href="mailto:hello@scentstories.com"
                      className="flex items-center gap-3 text-text-secondary hover:text-brass transition-colors"
                    >
                      <Mail size={18} className="text-brass" />
                      <span className="text-sm">hello@scentstories.com</span>
                    </a>
                    <a
                      href="https://instagram.com/scentstories"
                      className="flex items-center gap-3 text-text-secondary hover:text-brass transition-colors"
                    >
                      <Instagram size={18} className="text-brass" />
                      <span className="text-sm">@scentstories</span>
                    </a>
                    <div className="flex items-start gap-3 text-text-secondary">
                      <MapPin size={18} className="text-brass mt-0.5" />
                      <span className="text-sm">
                        Artisan Workshop
                        <br />
                        New York, NY
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-text-secondary">
                      <Clock size={18} className="text-brass mt-0.5" />
                      <span className="text-sm">
                        Mon-Fri, 9am-6pm EST
                        <br />
                        Usually respond within 24 hours
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-brass/5 border border-brass/10">
                  <p className="text-sm font-medium text-text-primary">
                    Custom &amp; Wholesale Inquiries
                  </p>
                  <p className="mt-1 text-text-muted text-xs leading-relaxed">
                    We welcome custom projects for corporate gifting, weddings,
                    and special events. Email us with details and we&apos;ll
                    create a custom proposal.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.1} className="lg:col-span-3">
              {submitted ? (
                <div className="text-center py-16">
                  <CheckCircle className="mx-auto text-brass" size={48} />
                  <h3 className="mt-6 font-serif text-2xl text-text-primary font-semibold">
                    Message sent
                  </h3>
                  <p className="mt-3 text-text-muted max-w-sm mx-auto">
                    We&apos;ll get back to you within 24 hours. Thank you for
                    reaching out.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-warm-white rounded-2xl p-8 border border-cream-dark/50 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-text-primary mb-1.5 block">
                        Name
                      </label>
                      <Input placeholder="Your name" required />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-primary mb-1.5 block">
                        Email
                      </label>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailVerified(false);
                        }}
                      />
                      {email && email.includes("@") && !emailVerified && (
                        <div className="mt-3">
                          <EmailVerification
                            email={email}
                            onVerified={() => setEmailVerified(true)}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-text-primary mb-1.5 block">
                      Subject
                    </label>
                    <Input placeholder="What is this about?" required />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-text-primary mb-1.5 block">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell us what's on your mind..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={!emailVerified}
                  >
                    Send Message
                  </Button>

                  {!emailVerified && email && email.includes("@") && (
                    <p className="text-xs text-text-muted text-center">
                      Please verify your email address before sending
                    </p>
                  )}
                </form>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
