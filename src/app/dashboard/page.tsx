"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brass/20 border-t-brass rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-charcoal/60">Loading your story...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-parchment">
      {/* Header */}
      <header className="bg-charcoal text-white py-6">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-serif tracking-tight">
            Scent Stories
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-white/60">Welcome, {session.user?.name || "Storyteller"}</span>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-sm px-4 py-2 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-serif text-charcoal mb-2">Your Dashboard</h1>
        <p className="text-charcoal/60 mb-10">Manage your scent stories and account settings.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {/* My Stories */}
          <div className="bg-white rounded-2xl border border-brass/10 p-6 shadow-sm">
            <div className="w-12 h-12 bg-brass/10 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="font-serif text-lg text-charcoal mb-2">My Stories</h3>
            <p className="text-sm text-charcoal/60 mb-4">View and manage your personalized scent collections.</p>
            <Link
              href="/build-your-story"
              className="inline-flex items-center gap-1 text-sm font-medium text-brass hover:text-brass/80 transition-colors"
            >
              Create New Story →
            </Link>
          </div>

          {/* Book Consultation */}
          <div className="bg-white rounded-2xl border border-brass/10 p-6 shadow-sm">
            <div className="w-12 h-12 bg-brass/10 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg text-charcoal mb-2">Book a Consultation</h3>
            <p className="text-sm text-charcoal/60 mb-4">Meet with a scent expert to craft your perfect story.</p>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-1 text-sm font-medium text-brass hover:text-brass/80 transition-colors"
            >
              Book Now →
            </Link>
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-2xl border border-brass/10 p-6 shadow-sm">
            <div className="w-12 h-12 bg-brass/10 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg text-charcoal mb-2">Account Settings</h3>
            <p className="text-sm text-charcoal/60 mb-4">Update your profile and preferences.</p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-charcoal/40 cursor-not-allowed">
              Coming Soon
            </span>
          </div>
        </div>

        {/* Account Info */}
        <div className="mt-10 bg-white rounded-2xl border border-brass/10 p-6 shadow-sm">
          <h3 className="font-serif text-lg text-charcoal mb-4">Account Information</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-charcoal/50">Name</span>
              <p className="text-charcoal font-medium">{session.user?.name || "—"}</p>
            </div>
            <div>
              <span className="text-charcoal/50">Email</span>
              <p className="text-charcoal font-medium">{session.user?.email || "—"}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
