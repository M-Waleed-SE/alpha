import { NextResponse } from "next/server";

const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || "info@alphagenomic.site";

interface ContactPayload {
  name?: string;
  email?: string;
  organization?: string;
  category?: string;
  assayCode?: string;
  details?: string;
  attachmentName?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const organization = body.organization?.trim() || "";
    const category = body.category?.trim() || "General Inquiry";
    const assayCode = body.assayCode?.trim() || "N/A";
    const details = body.details?.trim() || "";
    const attachmentName = body.attachmentName?.trim() || "None";

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || organization.length < 2 || details.length < 20) {
      return NextResponse.json(
        { ok: false, error: "Invalid inquiry fields supplied." },
        { status: 400 }
      );
    }

    const ticketId = `AG-REQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL || "AlphaGenomic Website <noreply@alphagenomic.site>";
      const subject = `[${ticketId}] ${category} — ${name} (${organization})`;
      const textBody = [
        `Reference ID: ${ticketId}`,
        `Category: ${category}`,
        `Assay / Target Journal: ${assayCode}`,
        `Investigator: ${name}`,
        `Email: ${email}`,
        `Organization: ${organization}`,
        `Attached File Reference: ${attachmentName}`,
        "",
        "Query / Protocol Details:",
        details,
      ].join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: true,
            mode: "mailto-fallback",
            recipient: RECIPIENT_EMAIL,
            ticketId,
          },
          { status: 200 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "email-dispatched",
        recipient: RECIPIENT_EMAIL,
        ticketId,
      });
    }

    return NextResponse.json({
      ok: true,
      mode: "mailto-fallback",
      recipient: RECIPIENT_EMAIL,
      ticketId,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process inquiry payload." },
      { status: 400 }
    );
  }
}
