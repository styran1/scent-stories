"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { CipherEdition } from "@/lib/cipher-editions";

export function GuessForm({ edition }: { edition: CipherEdition }) {
  const [answers, setAnswers] = useState(["", "", ""]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sealed, setSealed] = useState(false);

  const ready =
    name.trim().length > 1 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    answers.every((answer) => answer.trim().length > 1);

  if (sealed) {
    return (
      <div className="bg-charcoal text-cream rounded-2xl p-8 md:p-10 border border-brass/20">
        <p className="text-brass text-xs uppercase tracking-[0.3em]">Guess sealed</p>
        <h3 className="mt-3 font-serif text-2xl">Your answers are locked in.</h3>
        <p className="mt-3 text-cream/60 leading-relaxed">
          Compare your reading with the perfumer&apos;s notes. The reveal is open to you now.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link href={`/cipher/${edition.slug}/reveal?code=${edition.revealCode}`}>
            <Button variant="primary">Open the reveal</Button>
          </Link>
          <Link href={`/cipher/${edition.slug}`}>
            <Button
              variant="secondary"
              className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
            >
              Back to the edition
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      className="bg-warm-white rounded-2xl border border-cream-dark p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        if (ready) setSealed(true);
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs uppercase tracking-wider text-text-muted">Your name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full h-11 px-3 rounded-lg border border-cream-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brass"
            placeholder="Name"
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-wider text-text-muted">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full h-11 px-3 rounded-lg border border-cream-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brass"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <div className="mt-6 space-y-4">
        {edition.clues.map((clue, index) => (
          <label key={clue} className="block">
            <span className="text-sm text-text-secondary">
              {index + 1}. {clue}
            </span>
            <input
              value={answers[index]}
              onChange={(event) =>
                setAnswers((current) =>
                  current.map((answer, position) =>
                    position === index ? event.target.value : answer
                  )
                )
              }
              className="mt-2 w-full h-11 px-3 rounded-lg border border-cream-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brass"
              placeholder="Your reading"
            />
          </label>
        ))}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
        <Button type="submit" variant="primary" disabled={!ready}>
          Seal my guess
        </Button>
        <p className="text-xs text-text-muted">
          One guess per edition. Your answers stay with the edition, not on a public page.
        </p>
      </div>
    </form>
  );
}
