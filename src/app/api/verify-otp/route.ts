import { NextRequest, NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { verifyOtp } from "@/lib/otp";

// Rate limit: 10 verify attempts per 10 minutes per IP
const RATE_LIMIT = { windowSeconds: 10 * 60, maxRequests: 10 };

export async function POST(request: NextRequest) {
  // --- Rate limiting ---
  const ip = getClientIp(request);
  const { allowed, resetAt } = rateLimit(`verify-check:${ip}`, RATE_LIMIT);

  if (!allowed) {
    return NextResponse.json(
      { error: "Too many verification attempts. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  // --- Parse body ---
  let body: { email?: string; code?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.toLowerCase().trim();
  const code = body.code?.trim();

  if (!email || !code) {
    return NextResponse.json(
      { error: "Email and verification code are required" },
      { status: 400 }
    );
  }

  if (!/^\d{6}$/.test(code)) {
    return NextResponse.json(
      { error: "Verification code must be 6 digits" },
      { status: 400 }
    );
  }

  // --- Verify ---
  const result = verifyOtp(email, code);

  if (result.success) {
    return NextResponse.json({
      success: true,
      message: result.message,
      verified: true,
    });
  }

  return NextResponse.json(
    {
      success: false,
      message: result.message,
      verified: false,
    },
    { status: 400 }
  );
}
