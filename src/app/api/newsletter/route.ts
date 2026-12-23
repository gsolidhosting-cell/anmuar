import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { getSupabaseAdminClient } from "@/lib/supabase";

const subscribeSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(160),
  interest: z.string().trim().min(2).max(64).default("vinyl_list"),
  locale: z.enum(["es", "en"]).default("es"),
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    const rate = checkRateLimit(`newsletter:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: `Rate limit reached. Retry in ${rate.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = subscribeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const { email, interest, locale } = parsed.data;
    const supabaseAdmin = getSupabaseAdminClient();

    if (supabaseAdmin) {
      const { error } = await supabaseAdmin
        .from("newsletter_subscribers")
        .upsert(
          { email: email.toLowerCase(), interest, locale },
          { onConflict: "email,interest" }
        );

      if (error) {
        console.error("[Newsletter] Supabase upsert failed:", error);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        interest,
        message:
          locale === "es"
            ? "Registrado en la lista privada de ANMUAR."
            : "Added to the ANMUAR private vinyl list.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/newsletter] Error:", err);
    return NextResponse.json(
      { error: "Unable to save subscription right now." },
      { status: 500 }
    );
  }
}
