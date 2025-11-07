import { NextRequest, NextResponse } from "next/server";

// Rate limiting note: In production, use a proper rate limiting library
// like @upstash/ratelimit or implement Redis-based rate limiting
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5;

// Simple in-memory rate limiting (not production-ready)
const requestCounts = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = requestCounts.get(ip);

  if (!record || now > record.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  record.count++;
  return true;
}

export async function POST(request: NextRequest) {
  const ip = request.ip || request.headers.get("x-forwarded-for") || "unknown";

  // Rate limiting
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();

    // Honeypot check
    if (body._gotcha) {
      return NextResponse.json({ success: true }); // Silent fail for bots
    }

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Time-based spam check (submission too fast = likely bot)
    const timestamp = body._timestamp;
    if (timestamp && Date.now() - timestamp < 2000) {
      return NextResponse.json(
        { error: "Submission too fast. Please try again." },
        { status: 400 }
      );
    }

    // In production, send email via service (SendGrid, Resend, etc.)
    // For now, this is a stub
    console.log("Contact form submission:", {
      name: body.name,
      email: body.email,
      message: body.message,
    });

    return NextResponse.json({
      success: true,
      message: "Message received. Thank you!",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

