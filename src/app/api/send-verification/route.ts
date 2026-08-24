import { NextRequest, NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { storeOtp, OTP_CONFIG } from "@/lib/otp";

// Rate limit: 3 send requests per 10 minutes per IP
const RATE_LIMIT = { windowSeconds: 10 * 60, maxRequests: 3 };

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  // --- Rate limiting ---
  const ip = getClientIp(request);
  const { allowed, remaining, resetAt } = rateLimit(`verify-send:${ip}`, RATE_LIMIT);

  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  // --- Parse body ---
  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.toLowerCase().trim();
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }

  // --- Generate & store OTP ---
  const code = storeOtp(email);

  // --- Send the code ---
  // TODO: Replace with real email service (Resend, SendGrid, etc.)
  // For now, log to console so you can see the code during development
  console.log(`\n========================================`);
  console.log(`📧 VERIFICATION CODE for ${email}`);
  console.log(`   Code: ${code}`);
  console.log(`   Expires in ${OTP_CONFIG.expiryMs / 60000} minutes`);
  console.log(`========================================\n`);

  return NextResponse.json({
    success: true,
    message: "Verification code sent to your email",
    expiresIn: OTP_CONFIG.expiryMs / 1000,
    // Include code in response during development (REMOVE in production!)
    _devCode: code,
  });
}
