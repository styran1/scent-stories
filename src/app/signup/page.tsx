"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Password strength indicators
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setSuccess(data.message || "Account created! Check your email to verify.");
      
      // Redirect to login after 3 seconds
      setTimeout(() => router.push("/login"), 3000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <AuthLayout title="Check Your Email" subtitle="We've sent you a verification link">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-charcoal/70">{success}</p>
          <p className="text-sm text-charcoal/50">Redirecting to login in a few seconds...</p>
          <Link
            href="/login"
            className="inline-block mt-4 px-6 py-2 bg-brass text-white rounded-lg hover:bg-brass/90 transition-colors"
          >
            Go to Login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Create Account" subtitle="Start writing your scent story">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-charcoal/70 mb-1">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
            className="w-full px-4 py-3 rounded-lg border border-brass/20 bg-parchment/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:ring-2 focus:ring-brass/40 transition-colors"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal/70 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg border border-brass/20 bg-parchment/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:ring-2 focus:ring-brass/40 transition-colors"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-charcoal/70 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg border border-brass/20 bg-parchment/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:ring-2 focus:ring-brass/40 transition-colors"
            placeholder="••••••••"
          />
          {/* Password strength */}
          {password.length > 0 && (
            <div className="mt-2 grid grid-cols-2 gap-1">
              {(["length", "upper", "lower", "number"] as const).map((key) => (
                <div key={key} className="flex items-center gap-1 text-xs">
                  <span className={checks[key] ? "text-green-600" : "text-charcoal/30"}>
                    {checks[key] ? "✓" : "○"}
                  </span>
                  <span className={checks[key] ? "text-charcoal/60" : "text-charcoal/30"}>
                    {key === "length" ? "8+ chars" : key === "upper" ? "Uppercase" : key === "lower" ? "Lowercase" : "Number"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-charcoal/70 mb-1">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg border border-brass/20 bg-parchment/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:ring-2 focus:ring-brass/40 transition-colors"
            placeholder="••••••••"
          />
          {confirmPassword && password !== confirmPassword && (
            <p className="text-xs text-red-500 mt-1">Passwords don&apos;t match</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !checks.length || !checks.upper || !checks.lower || !checks.number}
          className="w-full py-3 bg-brass text-white font-medium rounded-lg hover:bg-brass/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-charcoal/60">
          Already have an account?{" "}
          <Link href="/login" className="text-brass font-medium hover:text-brass/80 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
