"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
  };

  if (!token) {
    return (
      <AuthLayout title="Invalid Link" subtitle="No reset token provided">
        <div className="text-center">
          <Link href="/forgot-password" className="text-brass hover:text-brass/80 transition-colors">
            Request a new reset link
          </Link>
        </div>
      </AuthLayout>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setSuccess(data.message || "Password reset successfully!");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <AuthLayout title="Password Reset" subtitle="Your password has been updated">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-charcoal/70">{success}</p>
          <Link
            href="/login"
            className="inline-block mt-4 px-6 py-3 bg-brass text-white rounded-lg hover:bg-brass/90 transition-colors font-medium"
          >
            Sign In
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="New Password" subtitle="Choose a strong password for your account">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-charcoal/70 mb-1">
            New Password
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
          {loading ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </AuthLayout>
  );
}
