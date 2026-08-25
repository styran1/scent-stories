import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashToken } from "@/lib/auth-helpers";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");

  if (!token) {
    return NextResponse.redirect(
      new URL("/verify-email?error=missing-token", request.url)
    );
  }

  // Hash the token to compare with stored hash
  const hashedToken = hashToken(token);

  // Find the verification token
  const verificationToken = await prisma.verificationToken.findUnique({
    where: { token: hashedToken },
  });

  if (!verificationToken) {
    return NextResponse.redirect(
      new URL("/verify-email?error=invalid-token", request.url)
    );
  }

  // Check expiry
  if (new Date() > verificationToken.expires) {
    await prisma.verificationToken.delete({ where: { token: hashedToken } });
    return NextResponse.redirect(
      new URL("/verify-email?error=expired", request.url)
    );
  }

  // Verify the user's email
  const email = verificationToken.identifier;

  await prisma.user.update({
    where: { email },
    data: { emailVerified: new Date() },
  });

  // Delete the used token
  await prisma.verificationToken.delete({ where: { token: hashedToken } });

  console.log(`✅ Email verified: ${email}`);

  return NextResponse.redirect(
    new URL("/verify-email?success=true", request.url)
  );
}
