import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { randomBytes, createHash } from "crypto";

const SALT_ROUNDS = 12;

/** Hash a password with bcrypt */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/** Compare a password against a bcrypt hash */
export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/** Generate a random hex token */
export function generateToken(length = 32): string {
  return randomBytes(length).toString("hex");
}

/** Hash a token for storage (SHA-256) */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Create a JWT with the given payload */
export async function createJwt(
  payload: Record<string, unknown>,
  secret: string,
  expiresIn = "15m"
): Promise<string> {
  const encoder = new TextEncoder();
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(encoder.encode(secret));
}

/** Verify and decode a JWT */
export async function verifyJwt(token: string, secret: string) {
  try {
    const encoder = new TextEncoder();
    const { payload } = await jwtVerify(token, encoder.encode(secret));
    return payload;
  } catch {
    return null;
  }
}

/** Validate password strength */
export function validatePassword(password: string): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  if (password.length < 8) errors.push("At least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("At least 1 uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("At least 1 lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("At least 1 number");
  return { valid: errors.length === 0, errors };
}

/** Validate email format */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Sanitize user input */
export function sanitize(input: string): string {
  return input.replace(/[<>]/g, "").trim().slice(0, 200);
}
