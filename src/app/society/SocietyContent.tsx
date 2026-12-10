"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { ExperienceCard, SocietyCardSample, type Experience } from "@/components/society/ExperienceCard";
import { BookOpen, Calendar, FileText, FlaskConical } from "lucide-react";

const experiences: Experience[] = [
  {
    icon: FlaskConical,
    title: "The Blind Notes Challenge",
    description:
      "A scent arrives with no name. You identify the mystery ingredients through smell alone, and your record grows with every note you find.",
    timing: "Every month",
  },
  {
    icon: Calendar,
    title: "The Fragrance Table",
    description:
      "A curated social gathering that explores fragrance, food, culture and atmosphere. A few seats, one perfumer, one room.",
    timing: "Monthly gathering",
  },
  {
    icon: FileText,
    title: "The Nose Files",
    description:
      "You receive an unusual olfactory challenge and submit your interpretation. We publish the best readings, with the member's ID.",
    timing: "Members only",
  },
  {
    icon: BookOpen,
    title: "The Secret Chapter",
    description:
      "An invitation-only event where a new fragrance concept, an artistic collaboration or a creative experience is unveiled for the first time.",
    timing: "By invitation",
  },
];

const comparison = [
  {
    label: "The experience",
    cipher: "An individual experience",
    society: "A community experience",
  },
  {
    label: "The pull",
    cipher: "Mystery and discovery",
    society: "Exclusivity and participation",
  },
  {
    label: "The rhythm",
    cipher: "A one-time purchase",
    society: "A recurring membership",
  },
  {
    label: "The gain",
    cipher: "You decode a fragrance",
    society: "You develop your sense of smell",
  },
];

const faqs = [
  {
    question: "What does membership cost?",
    answer:
      "₹1,999 per month. The first month is a trial: one blind scent and one file, no table seat yet.",
  },
  {
    question: "How often do events run?",
    answer:
      "One challenge every month, one table evening every month, and one secret chapter each season.",
  },
  {
    question: "What if I miss a month?",
    answer:
      "Your Society ID stays. You earn points only for the challenges you complete, so a missed month costs nothing but a place on the board.",
  },
  {
    question: "Can I leave?",
    answer:
      "Yes. Membership is monthly and you can stop at any time. Your record stays if you return.",
  },
];

export function SocietyContent() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-charcoal text-cream relative overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <p className="text-brass text-xs uppercase tracking-[0.3em] mb-4">
                Scent Society
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
                Some experiences
                <br />
                are better kept
                <br />
                <span className="text-brass">exclusive</span>
              </h1>
              <p className="mt-6 text-cream/60 max-w-xl leading-relaxed">
                Welcome to Scent Society, a private community for people who see
                fragrance as more than something they wear.
              </p>
              <p className="mt-4 text-cream/50 max-w-xl leading-relaxed">
                From blind olfactory challenges to intimate fragrance gatherings,
                every chapter introduces a new way to explore the world of scent.
              </p>
              <p className="mt-5 font-serif text-lg italic text-brass">
                Earn your place. Discover your senses. Become part of the Society.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/society/apply">
                  <Button variant="primary" size="lg">
                    Request an invitation
                  </Button>
                </Link>
                <Link href="#experiences">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
                  >
                    The experiences
                  </Button>
                </Link>
              </div>
              <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-cream/40">
                Not everyone gets an invitation.
              </p>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative aspect-[3/2] rounded-2xl overflow-hidden border border-brass/20">
                <Image
                  src="/images/society/society-invitation.jpg"
                  alt="A sealed Society invitation with a brass seal"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What membership is */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            title="A club, not a loyalty programme"
            subtitle="We do not reward spending. We reward attention."
          />
          <AnimatedSection delay={0.1}>
            <p className="text-text-secondary leading-relaxed">
              Scent Society is for people who want to read fragrance, not just wear
              it. Each month you receive one secret experience and one challenge.
              You write what you find. Your record grows from what you complete,
              not from what you buy.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Experiences */}
      <section id="experiences" className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="The four experiences"
            subtitle="One of each, in rotation, all year"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map((experience, index) => (
              <ExperienceCard key={experience.title} experience={experience} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Cipher and Society compared */}
      <section className="py-20 md:py-28 bg-cream-dark/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Two sides of one house"
            subtitle="Cipher is something you solve. Society is something you join. Most members do both."
          />
          <AnimatedSection>
            <div className="rounded-2xl border border-cream-dark bg-warm-white overflow-hidden">
              <div className="hidden sm:grid grid-cols-3 gap-6 px-6 py-4 border-b border-cream-dark text-[10px] uppercase tracking-[0.25em] text-text-muted">
                <span />
                <span className="text-text-primary">Scent Cipher</span>
                <span className="text-text-primary">Scent Society</span>
              </div>
              <dl className="divide-y divide-cream-dark">
                {comparison.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-6 px-6 py-5"
                  >
                    <dt className="text-[10px] uppercase tracking-[0.25em] text-brass-dark">
                      {row.label}
                    </dt>
                    <dd className="text-sm text-text-secondary">
                      <span className="sm:hidden text-text-muted">Cipher: </span>
                      {row.cipher}
                    </dd>
                    <dd className="text-sm text-text-secondary">
                      <span className="sm:hidden text-text-muted">Society: </span>
                      {row.society}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="mt-8 text-center">
            <Link href="/cipher">
              <Button variant="secondary">Explore Scent Cipher</Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Member identity */}
      <section className="py-20 md:py-28 bg-cream-dark/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <SectionHeading
                title="A record with your name on it"
                subtitle="Your membership is a document, not a discount."
                align="left"
              />
              <ul className="space-y-4 text-text-secondary">
                {[
                  "A unique Society ID, yours for as long as you stay.",
                  "A digital record of every challenge you complete.",
                  "Event access: the table, the tastings, the closed evenings.",
                  "A rank that moves with your completed challenges.",
                  "Invitations to collaborate on future editions.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 block w-1.5 h-1.5 rounded-full bg-brass shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.1}>
              <SocietyCardSample />
              <p className="mt-4 text-center text-xs text-text-muted">
                A sample member card. Your ID is issued after your invitation.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* How to join */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How to join"
            subtitle="Three steps. The second one is the hard one."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Apply", text: "Tell us your name, your city and why you want in." },
              { step: "2", title: "We read it", text: "We accept a small number each month. Not every application is accepted." },
              { step: "3", title: "Get your invitation", text: "Your Society ID arrives with the first month's experience." },
            ].map((item, index) => (
              <AnimatedSection key={item.step} delay={index * 0.1}>
                <div className="text-center">
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-brass flex items-center justify-center">
                    <span className="font-serif text-charcoal font-bold text-lg">{item.step}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Questions" />
          <div className="divide-y divide-cream-dark border-y border-cream-dark">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-lg text-text-primary marker:content-none list-none">
                  {faq.question}
                  <span className="text-brass transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-20 md:py-24 bg-charcoal text-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold">
              Not everyone gets an invitation.
            </h2>
            <p className="mt-4 text-cream/50">
              ₹1,999 per month. The first month is a trial. Seats are limited.
            </p>
            <div className="mt-8">
              <Link href="/society/apply">
                <Button variant="primary" size="lg">
                  Request an invitation
                </Button>
              </Link>
            </div>
            <p className="mt-8 text-sm text-cream/40">
              Prefer a bottle you can solve?{" "}
              <Link href="/cipher" className="text-brass hover:underline">
                Scent Cipher
              </Link>{" "}
              is a perfume to decode. Or go back to{" "}
              <Link href="/product" className="text-brass hover:underline">
                the shop
              </Link>
              .
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
