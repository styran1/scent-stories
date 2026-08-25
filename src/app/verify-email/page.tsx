"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const success = searchParams.get("success");
  const error = searchParams.get("error");

  if (success) {
    return (
      <AuthLayout title="Email Verified" subtitle="Your account is now active">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-charcoal/70">Your email has been verified successfully!</p>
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

  const errorMessage = {
    "missing-token": "No verification token provided.",
    "invalid-token": "This verification link is invalid.",
    expired: "This verification link has expired. Please sign up again to receive a new one.",
  }[error || ""] || "Something went wrong with email verification.";

  return (
    <AuthLayout title="Verification Issue" subtitle={errorMessage}>
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-red-50 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <Link
          href="/signup"
          className="inline-block mt-4 px-6 py-3 bg-brass text-white rounded-lg hover:bg-brass/90 transition-colors font-medium"
        >
          Try Again
        </Link>
      </div>
    </AuthLayout>
  );
}
