import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  subject?: unknown;
  website?: unknown; // Honeypot field for bot trapping
}

// Strict email regex (RFC 5322 compliant subset)
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export async function POST(req: NextRequest) {
  try {
    // 1. Content-Type Validation
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { success: false, error: "Content-Type must be application/json." },
        {
          status: 415,
          headers: {
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // 2. Safe Body Parsing
    let body: ContactRequestBody;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Malformed request payload. JSON body is required." },
        {
          status: 400,
          headers: {
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "no-store",
          },
        }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: "Request body must be a valid JSON object." },
        {
          status: 400,
          headers: {
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // 3. Honeypot Bot Trap: Reject silent automated submissions
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: "Thank you for reaching out!" },
        {
          status: 200,
          headers: {
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "no-store",
          },
        }
      );
    }

    const { name, email, message, subject } = body;

    // 4. Server-Side Validation: Name
    if (typeof name !== "string") {
      return NextResponse.json(
        { success: false, error: "Name is required and must be a string." },
        { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
      );
    }
    const cleanName = name.trim().replace(/[<>]/g, "");
    if (cleanName.length < 2 || cleanName.length > 80) {
      return NextResponse.json(
        { success: false, error: "Name must be between 2 and 80 characters." },
        { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
      );
    }

    // 5. Server-Side Validation: Email
    if (typeof email !== "string") {
      return NextResponse.json(
        { success: false, error: "Email is required and must be a string." },
        { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
      );
    }
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail.length < 5 || cleanEmail.length > 150 || !EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid, well-formed email address." },
        { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
      );
    }

    // 6. Server-Side Validation: Message
    if (typeof message !== "string") {
      return NextResponse.json(
        { success: false, error: "Message is required and must be a string." },
        { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
      );
    }
    const cleanMessage = message.trim().replace(/[<>]/g, "");
    if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
      return NextResponse.json(
        { success: false, error: "Message must be between 10 and 3,000 characters." },
        { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
      );
    }

    // 7. Server-Side Validation: Subject (Optional)
    let cleanSubject = "Portfolio Contact Inquiry";
    if (subject !== undefined && subject !== null) {
      if (typeof subject !== "string") {
        return NextResponse.json(
          { success: false, error: "Subject must be a string." },
          { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
        );
      }
      const trimmedSubject = subject.trim().replace(/[<>]/g, "");
      if (trimmedSubject.length > 150) {
        return NextResponse.json(
          { success: false, error: "Subject cannot exceed 150 characters." },
          { status: 400, headers: { "X-Content-Type-Options": "nosniff" } }
        );
      }
      if (trimmedSubject.length > 0) {
        cleanSubject = trimmedSubject;
      }
    }

    const timestamp = new Date().toISOString();

    // 8. Secure Server-Side Logging & Handling
    // Never expose API keys or sensitive env vars (e.g. GEMINI_API_KEY, secrets)
    console.log("[CONTACT_INQUIRY_RECEIVED]", {
      from: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      messageLength: cleanMessage.length,
      receivedAt: timestamp,
    });

    return NextResponse.json(
      {
        success: true,
        message: `Thank you for reaching out, ${cleanName}. Your message has been received! I will get back to you shortly.`,
        details: {
          recipient: "adityakrsrivastav2005@gmail.com",
          receivedAt: timestamp,
        },
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  } catch (error) {
    // Secure error shielding: do not return internal error stacks or env details
    console.error("[CONTACT_API_INTERNAL_ERROR]", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your message. Please reach out directly to adityakrsrivastav2005@gmail.com.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }
}

