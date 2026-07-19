import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const TO_EMAIL = "shahim.panjwani@gmail.com";

// Resend's shared onboarding sender works without domain verification.
// Once you verify a domain in Resend, swap this for something like
// "Halliday Systems <hello@yourdomain.com>".
const FROM_EMAIL = "Halliday Systems <onboarding@resend.dev>";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { restaurantName, name, email, phone, message } = body as Record<
      string,
      string | undefined
    >;

    if (!restaurantName || !name || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set.");
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New inquiry from ${restaurantName} — Halliday Systems`,
      text: [
        `Restaurant: ${restaurantName}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        "",
        "Message:",
        message?.trim() ? message : "(no message provided)",
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
