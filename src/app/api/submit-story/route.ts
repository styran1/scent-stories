import { NextRequest, NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

// Rate limit: 5 submissions per 15 minutes per IP
const RATE_LIMIT = { windowSeconds: 15 * 60, maxRequests: 5 };

/** Strip dangerous characters and trim whitespace */
function sanitize(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>]/g, "") // strip HTML tags
    .replace(/javascript:/gi, "") // strip JS URIs
    .trim()
    .slice(0, 500); // cap length
}

/** Deep-sanitize a nested object */
function sanitizeObject(obj: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string") {
      clean[key] = sanitize(value);
    } else if (Array.isArray(value)) {
      clean[key] = value.map((v) =>
        typeof v === "object" && v !== null
          ? sanitizeObject(v as Record<string, unknown>)
          : sanitize(v)
      );
    } else if (typeof value === "object" && value !== null) {
      clean[key] = sanitizeObject(value as Record<string, unknown>);
    } else {
      clean[key] = value;
    }
  }
  return clean;
}

/** Validate email format */
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  // --- Rate limiting ---
  const ip = getClientIp(request);
  const { allowed, remaining, resetAt } = rateLimit(ip, RATE_LIMIT);

  if (!allowed) {
    return NextResponse.json(
      {
        error: "Too many requests. Please try again later.",
        retryAfter: Math.ceil((resetAt - Date.now()) / 1000),
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
          "X-RateLimit-Limit": String(RATE_LIMIT.maxRequests),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
        },
      }
    );
  }

  // --- Parse & validate body ---
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  // Reject unreasonably large payloads (> 50KB)
  const rawBody = JSON.stringify(body);
  if (rawBody.length > 50_000) {
    return NextResponse.json(
      { error: "Payload too large" },
      { status: 413 }
    );
  }

  const { who, chapters, moods, preferences, booking } = body as Record<string, unknown>;

  // --- Required field validation ---
  if (!who || typeof who !== "object" || !(who as Record<string, unknown>).recipient) {
    return NextResponse.json({ error: "Missing 'who.recipient'" }, { status: 400 });
  }
  if (!chapters || typeof chapters !== "object") {
    return NextResponse.json({ error: "Missing 'chapters'" }, { status: 400 });
  }
  const chaptersObj = chapters as Record<string, unknown>;
  if (!Array.isArray(chaptersObj.chapters) || chaptersObj.chapters.length === 0) {
    return NextResponse.json({ error: "At least one chapter is required" }, { status: 400 });
  }
  if (chaptersObj.chapters.length > 10) {
    return NextResponse.json({ error: "Maximum 10 chapters allowed" }, { status: 400 });
  }
  if (!booking || typeof booking !== "object") {
    return NextResponse.json({ error: "Missing 'booking'" }, { status: 400 });
  }
  const bookingObj = booking as Record<string, unknown>;
  if (!bookingObj.email || typeof bookingObj.email !== "string" || !isValidEmail(bookingObj.email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }

  // --- Sanitize all inputs ---
  const sanitized = {
    who: sanitizeObject(who as Record<string, unknown>),
    chapters: sanitizeObject(chaptersObj),
    moods: moods ? sanitizeObject(moods as Record<string, unknown>) : null,
    preferences: preferences ? sanitizeObject(preferences as Record<string, unknown>) : null,
    booking: sanitizeObject(bookingObj),
  };

  console.log("Story submitted:", JSON.stringify(sanitized, null, 2));

  return NextResponse.json(
    {
      success: true,
      message: "Story submitted successfully",
      id: `story-${Date.now()}`,
    },
    {
      headers: {
        "X-RateLimit-Limit": String(RATE_LIMIT.maxRequests),
        "X-RateLimit-Remaining": String(remaining),
        "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
      },
    }
  );
}
