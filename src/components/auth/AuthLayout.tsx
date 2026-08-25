"use client";

import Link from "next/link";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-parchment flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="block text-center mb-8">
          <span className="text-3xl font-serif text-charcoal tracking-tight">
            Scent Stories
          </span>
          <span className="block text-xs text-charcoal/50 tracking-[0.3em] uppercase mt-1">
            Chapters Collection
          </span>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-brass/10 p-8">
          <h1 className="text-2xl font-serif text-charcoal text-center">{title}</h1>
          {subtitle && (
            <p className="text-sm text-charcoal/60 text-center mt-2">{subtitle}</p>
          )}
          <div className="mt-6">{children}</div>
        </div>

        {/* Footer link */}
        <p className="text-center text-xs text-charcoal/40 mt-6">
          © {new Date().getFullYear()} Scent Stories. All rights reserved.
        </p>
      </div>
    </div>
  );
}
