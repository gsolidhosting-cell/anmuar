import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { getSupabaseAdminClient } from "@/lib/supabase";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  inquiryType: z
    .enum(["booking", "spaces", "studio", "press", "care", "general"])
    .optional()
    .default("general"),
  subject: z.string().trim().max(160).optional().default("Website Enquiry"),
  message: z
    .string()
    .trim()
    .min(4, "Please write a brief message")
    .max(4000),
  website: z.string().max(0).optional(),
});

async function sendResendNotification(payload: {
  name: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFICATION_TO;
  const from =
    process.env.CONTACT_NOTIFICATION_FROM || "ANMUAR <noreply@anmuar.com>";

  if (!apiKey || apiKey.includes("your_resend") || !to) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject: `[ANMUAR] ${payload.subject || payload.name}`,
        text: [
          `From: ${payload.name} <${payload.email}>`,
          "",
          payload.message,
        ].join("\n"),
      }),
    });
  } catch (err) {
    console.warn("[Contact] Resend notification failed:", err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    const rate = checkRateLimit(`contact:${ip}`, 5, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please try again in ${rate.retryAfterSec}s.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, inquiryType, subject, message } = parsed.data;
    const cleanSubject = subject.trim() || "Website Enquiry";
    const ipHash = crypto
      .createHash("sha256")
      .update(ip)
      .digest("hex")
      .slice(0, 16);

    const supabaseAdmin = getSupabaseAdminClient();
    let persisted = false;

    if (supabaseAdmin) {
      const { error } = await supabaseAdmin.from("contact_messages").insert({
        name,
        email,
        inquiry_type: inquiryType,
        subject: cleanSubject,
        message,
        ip_hash: ipHash,
      });

      if (error) {
        console.error("[Contact] Supabase insert failed:", error);
        return NextResponse.json(
          {
            error:
              "Could not store your message. Please email info@anmuar.com directly.",
          },
          { status: 500 }
        );
      }
      persisted = true;
    }

    await sendResendNotification({
      name,
      email,
      inquiryType,
      subject: cleanSubject,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        persisted,
        message: "Thank you. Your message has been sent.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/contact] Error:", err);
    return NextResponse.json(
      { error: "Unexpected error processing your message." },
      { status: 500 }
    );
  }
}
