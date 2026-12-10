"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const email = "hello@scentstories.com";

export function ApplyForm() {
  const [form, setForm] = useState({ name: "", email: "", city: "", reason: "" });
  const [ready, setReady] = useState(false);

  const complete =
    form.name.trim().length > 1 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.reason.trim().length > 10;

  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    "Scent Society invitation request"
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCity: ${form.city}\n\nWhy I want to join:\n${form.reason}`
  )}`;

  return (
    <form
      className="bg-warm-white rounded-2xl border border-cream-dark p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        if (complete) setReady(true);
      }}
    >
      {[
        { key: "name" as const, label: "Full name", type: "text", placeholder: "Your name" },
        { key: "email" as const, label: "Email", type: "email", placeholder: "you@example.com" },
        { key: "city" as const, label: "City", type: "text", placeholder: "Where you live" },
      ].map((field) => (
        <label key={field.key} className="block mt-4 first:mt-0">
          <span className="text-xs uppercase tracking-wider text-text-muted">
            {field.label}
          </span>
          <input
            type={field.type}
            value={form[field.key]}
            placeholder={field.placeholder}
            onChange={(event) =>
              setForm((current) => ({ ...current, [field.key]: event.target.value }))
            }
            className="mt-2 w-full h-11 px-3 rounded-lg border border-cream-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brass"
          />
        </label>
      ))}

      <label className="block mt-4">
        <span className="text-xs uppercase tracking-wider text-text-muted">
          Why do you want to join?
        </span>
        <textarea
          value={form.reason}
          rows={4}
          onChange={(event) =>
            setForm((current) => ({ ...current, reason: event.target.value }))
          }
          placeholder="A few honest lines."
          className="mt-2 w-full px-3 py-2 rounded-lg border border-cream-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brass resize-none"
        />
      </label>

      {ready ? (
        <div className="mt-6 rounded-xl border border-brass/40 bg-brass/5 p-5">
          <p className="font-serif text-lg text-text-primary">Your request is ready to send.</p>
          <p className="mt-2 text-sm text-text-muted leading-relaxed">
            Every request is read by hand. Send it to {email} and we will reply if a
            place opens.
          </p>
          <a href={mailto} className="inline-block mt-4">
            <Button variant="primary">Send my request</Button>
          </a>
        </div>
      ) : (
        <div className="mt-6">
          <Button type="submit" variant="primary" disabled={!complete}>
            Request an invitation
          </Button>
          <p className="mt-3 text-xs text-text-muted">
            Not every request is accepted. We keep the club small on purpose.
          </p>
        </div>
      )}
    </form>
  );
}
