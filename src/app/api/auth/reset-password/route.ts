import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, hashToken, validatePassword } from "@/lib/auth-helpers";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const RATE_LIMIT = { windowSeconds: 15 * 60, maxRequests: 5 };

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const { allowed, resetAt } = rateLimit(`reset-pw:${ip}`, RATE_LIMIT);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)) } }
    );
  }

  let body: { token?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { token, password } = body;

  if (!token || typeof token !== "string") {
    return NextResponse.json({ error: "Reset token is required" }, { status: 400 });
  }

  if (!password || typeof password !== "string") {
    return NextResponse.json({ error: "New password is required" }, { status: 400 });
  }

  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) {
    return NextResponse.json({ error: passwordCheck.errors[0] }, { status: 400 });
  }

  const hashedToken = hashToken(token);

  const resetRecord = await prisma.passwordReset.findUnique({
    where: { token: hashedToken },
  });

  if (!resetRecord || resetRecord.used) {
    return NextResponse.json({ error: "Invalid or expired reset token" }, { status: 400 });
  }

  if (new Date() > resetRecord.expires) {
    await prisma.passwordReset.delete({ where: { token: hashedToken } });
    return NextResponse.json({ error: "Reset token has expired" }, { status: 400 });
  }

  // Hash new password and update user
  const hashedPassword = await hashPassword(password);

  await prisma.user.update({
    where: { id: resetRecord.userId },
    data: { password: hashedPassword },
  });

  // Mark token as used
  await prisma.passwordReset.update({
    where: { token: hashedToken },
    data: { used: true },
  });

  // Delete all sessions for this user (force re-login)
  await prisma.session.deleteMany({
    where: { userId: resetRecord.userId },
  });

  console.log(`✅ Password reset for user ID: ${resetRecord.userId}`);

  return NextResponse.json({
    success: true,
    message: "Password reset successfully. You can now log in with your new password.",
  });
}
