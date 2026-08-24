"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EmailVerification } from "@/components/ui/email-verification";
import { CheckCircle, MessageCircle, Eye, Sparkles } from "lucide-react";

const whatToExpect = [
  {
    icon: MessageCircle,
    title: "Share Your Story",
    description:
      "We'll walk through your chapters, discussing the memories, emotions, and imagery behind each milestone.",
    duration: "20 minutes",
  },
  {
    icon: Sparkles,
    title: "Scent Matching",
    description:
      "Our artisan translates your story into fragrance families, suggesting specific notes and compositions.",
    duration: "During session",
  },
  {
    icon: Eye,
    title: "Preview & Refine",
    description:
      "We'll create a digital mockup of your Chapters Box with proposed scents. Request changes until it's perfect.",
    duration: "3-5 days after",
  },
];

export function ConsultationContent() {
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
      <section className="py-20 md:py-28 bg-charcoal text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
              Story Consultation
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold">
              Your Personal
              <br />
              <span className="text-brass">Scent Consultation</span>
            </h1>
            <p className="mt-6 text-cream/50 max-w-xl mx-auto leading-relaxed">
              A complimentary one-on-one session with our fragrance artisans.
              We&apos;ll help you translate your story into scent.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What to Expect"
            subtitle="A guided experience from story to scent"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whatToExpect.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.15}>
                <div className="text-center">
                  <div className="mx-auto mb-4 w-14 h-14 rounded-full border-2 border-brass/30 flex items-center justify-center">
                    <item.icon className="text-brass" size={22} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-text-muted text-sm leading-relaxed max-w-xs mx-auto">
                    {item.description}
                  </p>
                  <p className="mt-2 text-brass text-xs uppercase tracking-wider">
                    {item.duration}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Book Your Session"
            subtitle="Complimentary with every Chapters Box purchase"
          />

          {submitted ? (
            <AnimatedSection>
              <div className="text-center py-12">
                <CheckCircle className="mx-auto text-brass" size={56} />
                <h3 className="mt-6 font-serif text-2xl text-text-primary font-semibold">
                  We&apos;ll be in touch soon
                </h3>
                <p className="mt-3 text-text-muted max-w-sm mx-auto">
                  Check your email for a confirmation. Our team will reach out
                  within 24 hours to schedule your consultation.
                </p>
              </div>
            </AnimatedSection>
          ) : (
            <AnimatedSection>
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
                    Phone (optional)
                  </label>
                  <Input type="tel" placeholder="+1 (555) 000-0000" />
                </div>

                <div>
                  <label className="text-sm font-medium text-text-primary mb-1.5 block">
                    Preferred date & time
                  </label>
                  <Input type="datetime-local" />
                </div>

                <div>
                  <label className="text-sm font-medium text-text-primary mb-1.5 block">
                    Tell us a bit about what you&apos;re looking for
                  </label>
                  <Textarea
                    placeholder="e.g., A 3-chapter box for my parents' anniversary..."
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={!emailVerified}
                >
                  Book Consultation
                </Button>

                {!emailVerified && email && email.includes("@") && (
                  <p className="text-xs text-text-muted text-center">
                    Please verify your email address before booking
                  </p>
                )}

                <p className="text-text-muted text-xs text-center">
                  Free with every Chapters Box. 30-minute virtual or in-person session.
                </p>
              </form>
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  );
}
