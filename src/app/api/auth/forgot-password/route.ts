import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateToken, hashToken, isValidEmail } from "@/lib/auth-helpers";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const RATE_LIMIT = { windowSeconds: 15 * 60, maxRequests: 3 };

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const { allowed, resetAt } = rateLimit(`forgot-pw:${ip}`, RATE_LIMIT);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)) } }
    );
  }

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

  const user = await prisma.user.findUnique({ where: { email } });

  // Always return success to prevent email enumeration
  if (!user) {
    return NextResponse.json({
      success: true,
      message: "If an account with that email exists, we've sent a password reset link.",
    });
  }

  // Delete old reset tokens for this user
  await prisma.passwordReset.deleteMany({ where: { userId: user.id } });

  // Create new reset token (1 hour expiry)
  const token = generateToken();
  const hashedToken = hashToken(token);
  const expires = new Date(Date.now() + 60 * 60 * 1000);

  await prisma.passwordReset.create({
    data: { token: hashedToken, userId: user.id, expires },
  });

  const resetUrl = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/reset-password?token=${token}`;

  console.log(`\n📧 PASSWORD RESET for ${email}`);
  console.log(`   URL: ${resetUrl}`);
  console.log(`   Token: ${token}\n`);

  if (resend) {
    try {
      await resend.emails.send({
        from: `Scent Stories <${process.env.CONTACT_EMAIL || "hello@scentstories.com"}>`,
        to: email,
        subject: "Reset your Scent Stories password",
        html: `
          <div style="font-family: serif; max-width: 600px; margin: 0 auto; padding: 40px; background: #faf8f5; color: #1a1a1a;">
            <h1 style="font-size: 24px; color: #8B7355;">Password Reset</h1>
            <p style="margin-top: 16px; line-height: 1.6;">Hi ${user.name || "there"}, we received a request to reset your password.</p>
            <a href="${resetUrl}" style="display: inline-block; margin-top: 24px; padding: 14px 32px; background: #8B7355; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">Reset Password</a>
            <p style="margin-top: 24px; font-size: 14px; color: #666;">This link expires in 1 hour. If you didn't request this, you can safely ignore this email.</p>
          </div>
        `,
      });
    } catch (error) {
      console.error("Failed to send reset email:", error);
    }
  }

  return NextResponse.json({
    success: true,
    message: "If an account with that email exists, we've sent a password reset link.",
    _devToken: process.env.NODE_ENV === "development" ? token : undefined,
  });
}
