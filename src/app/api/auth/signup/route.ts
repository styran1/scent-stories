import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  hashPassword,
  generateToken,
  hashToken,
  validatePassword,
  isValidEmail,
  sanitize,
} from "@/lib/auth-helpers";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const RATE_LIMIT = { windowSeconds: 15 * 60, maxRequests: 5 };

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip = getClientIp(request);
  const { allowed, resetAt } = rateLimit(`signup:${ip}`, RATE_LIMIT);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many signup attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)) } }
    );
  }

  // Parse body
  let body: { name?: string; email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = sanitize(body.name || "");
  const email = body.email?.toLowerCase().trim();
  const password = body.password || "";

  // Validate
  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) {
    return NextResponse.json({ error: passwordCheck.errors[0] }, { status: 400 });
  }

  // Check if email exists (timing-safe: always hash even if user exists)
  const existingUser = await prisma.user.findUnique({ where: { email } });

  // Hash password
  const hashedPassword = await hashPassword(password);

  if (existingUser) {
    // Email exists — if not verified, allow re-send verification
    if (!existingUser.emailVerified) {
      const token = generateToken();
      const hashedToken = hashToken(token);
      const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

      // Delete old verification tokens for this email
      await prisma.verificationToken.deleteMany({ where: { identifier: email } });

      // Save new token
      await prisma.verificationToken.create({
        data: { identifier: email, token: hashedToken, expires },
      });

      // Send verification email
      await sendVerificationEmail(email, token, name);

      return NextResponse.json({
        success: true,
        message: "Account exists but isn't verified. A new verification email has been sent.",
        _devToken: process.env.NODE_ENV === "development" ? token : undefined,
      });
    }

    return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
  }

  // Create user
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  // Create verification token
  const token = generateToken();
  const hashedToken = hashToken(token);
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await prisma.verificationToken.create({
    data: { identifier: email, token: hashedToken, expires },
  });

  // Send verification email
  await sendVerificationEmail(email, token, name);

  console.log(`✅ User created: ${email} (ID: ${user.id})`);

  return NextResponse.json({
    success: true,
    message: "Account created! Please check your email to verify your account.",
    _devToken: process.env.NODE_ENV === "development" ? token : undefined,
  });
}

async function sendVerificationEmail(email: string, token: string, name: string) {
  const verifyUrl = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/auth/verify-email?token=${token}`;

  // Log in development
  console.log(`\n========================================`);
  console.log(`📧 VERIFICATION EMAIL for ${email}`);
  console.log(`   Name: ${name}`);
  console.log(`   URL: ${verifyUrl}`);
  console.log(`   Token: ${token}`);
  console.log(`========================================\n`);

  if (!resend) {
    console.log("   (Resend not configured — email not sent)");
    return;
  }

  try {
    await resend.emails.send({
      from: `Scent Stories <${process.env.CONTACT_EMAIL || "hello@scentstories.com"}>`,
      to: email,
      subject: "Verify your Scent Stories account",
      html: `
        <div style="font-family: serif; max-width: 600px; margin: 0 auto; padding: 40px; background: #faf8f5; color: #1a1a1a;">
          <h1 style="font-size: 24px; color: #8B7355;">Welcome to Scent Stories, ${name}</h1>
          <p style="margin-top: 16px; line-height: 1.6;">Thank you for creating an account. Please verify your email address to get started.</p>
          <a href="${verifyUrl}" style="display: inline-block; margin-top: 24px; padding: 14px 32px; background: #8B7355; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">Verify Email Address</a>
          <p style="margin-top: 24px; font-size: 14px; color: #666;">This link expires in 24 hours. If you didn't create this account, you can safely ignore this email.</p>
        </div>
      `,
    });
  } catch (error) {
    console.error("Failed to send verification email:", error);
  }
}
