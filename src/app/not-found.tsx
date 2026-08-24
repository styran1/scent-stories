"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-cream">
      <div className="text-center px-4">
        <p className="font-serif text-8xl font-bold text-brass/20">404</p>
        <h1 className="mt-4 font-serif text-3xl md:text-4xl text-text-primary font-semibold">This chapter doesn’t exist yet</h1>
        <p className="mt-3 text-text-muted max-w-md mx-auto">The page you’re looking for isn’t part of the story. Let’s head back to the beginning.</p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link href="/"><Button variant="primary" size="lg">Back to Home</Button></Link>
          <Link href="/build-your-story"><Button variant="secondary" size="lg">Build Your Story</Button></Link>
        </div>
      </div>
    </section>
  );
}
