/**
 * In-memory OTP store.
 * In production, use Redis (e.g., Upstash) for multi-instance support.
 */

interface OtpEntry {
  code: string;
  email: string;
  createdAt: number;
  attempts: number;
  verified: boolean;
}

const store = new Map<string, OtpEntry>();

const OTP_LENGTH = 6;
const OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
const MAX_ATTEMPTS = 5;
const CLEANUP_INTERVAL = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanup() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;
  lastCleanup = now;
  for (const [key, entry] of store) {
    if (now - entry.createdAt > OTP_EXPIRY_MS) {
      store.delete(key);
    }
  }
}

/** Generate a numeric OTP code */
export function generateOtp(): string {
  let code = "";
  for (let i = 0; i < OTP_LENGTH; i++) {
    code += Math.floor(Math.random() * 10).toString();
  }
  return code;
}

/** Store an OTP for a given email */
export function storeOtp(email: string): string {
  cleanup();
  const normalized = email.toLowerCase().trim();
  const code = generateOtp();
  store.set(normalized, {
    code,
    email: normalized,
    createdAt: Date.now(),
    attempts: 0,
    verified: false,
  });
  return code;
}

/** Verify an OTP code. Returns success status and message. */
export function verifyOtp(
  email: string,
  code: string
): { success: boolean; message: string } {
  cleanup();
  const normalized = email.toLowerCase().trim();
  const entry = store.get(normalized);

  if (!entry) {
    return { success: false, message: "No verification code found. Please request a new one." };
  }

  if (entry.verified) {
    return { success: true, message: "Email already verified." };
  }

  if (Date.now() - entry.createdAt > OTP_EXPIRY_MS) {
    store.delete(normalized);
    return { success: false, message: "Verification code expired. Please request a new one." };
  }

  if (entry.attempts >= MAX_ATTEMPTS) {
    store.delete(normalized);
    return { success: false, message: "Too many attempts. Please request a new code." };
  }

  entry.attempts += 1;

  if (entry.code !== code) {
    return { success: false, message: `Invalid code. ${MAX_ATTEMPTS - entry.attempts} attempts remaining.` };
  }

  entry.verified = true;
  return { success: true, message: "Email verified successfully!" };
}

/** Check if an email has been verified */
export function isEmailVerified(email: string): boolean {
  const normalized = email.toLowerCase().trim();
  const entry = store.get(normalized);
  return entry?.verified === true;
}

/** Remove a verified OTP (call after successful form submission) */
export function clearOtp(email: string): void {
  const normalized = email.toLowerCase().trim();
  store.delete(normalized);
}

export const OTP_CONFIG = {
  length: OTP_LENGTH,
  expiryMs: OTP_EXPIRY_MS,
  maxAttempts: MAX_ATTEMPTS,
};
