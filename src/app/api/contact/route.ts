import { NextResponse } from "next/server";

const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || "info@oncoredoxlab.online";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Please submit a valid message." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { ok: false, error: "Please submit a valid message." },
      { status: 400 }
    );
  }

  const payload = body as Record<string, unknown>;
  const getText = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";
  const name = getText(payload.name);
  const email = getText(payload.email);
  const phone = getText(payload.phone);
  const message = getText(payload.message);

  if (
    name.length < 2 ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    phone.length > 40 ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { ok: false, error: "Please check your details and try again." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json({
      ok: true,
      mode: "mailto-fallback",
      recipient: RECIPIENT_EMAIL,
    });
  }

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL ||
    "OncoRedox Lab Website <noreply@oncoredoxlab.online>";
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject: `Website inquiry from ${name}`,
        text,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "The email service could not send your message. Please try again or email us directly.",
        },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "The email service is temporarily unavailable. Please try again or email us directly.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: "email-dispatched",
    recipient: RECIPIENT_EMAIL,
  });
}
