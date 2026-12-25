import { NextResponse } from "next/server";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({
      messages: [],
      subscribers: [],
      connected: false,
    });
  }

  const [msgRes, subRes] = await Promise.all([
    admin
      .from("contact_messages")
      .select("id, name, email, subject, inquiry_type, message, created_at")
      .order("created_at", { ascending: false })
      .limit(50),
    admin
      .from("newsletter_subscribers")
      .select("id, email, interest, locale, created_at")
      .order("created_at", { ascending: false })
      .limit(200),
  ]);

  return NextResponse.json({
    connected: true,
    messages: msgRes.data ?? [],
    subscribers: subRes.data ?? [],
  });
}
