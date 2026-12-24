import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

const TYPE_TO_TAG: Record<string, string[]> = {
  record: ["records"],
  space: ["spaces"],
  partnerLogo: ["spaces"],
  eventDate: ["spaces"],
  studioProject: ["studio"],
  careGuide: ["care"],
  siteSettings: ["settings"],
};

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const incomingSecret =
    req.headers.get("x-sanity-secret") ||
    req.nextUrl.searchParams.get("secret");

  if (!secret || secret.includes("your_random")) {
    return NextResponse.json(
      { error: "SANITY_REVALIDATE_SECRET is not configured." },
      { status: 503 }
    );
  }

  if (incomingSecret !== secret) {
    return NextResponse.json({ error: "Unauthorized webhook request" }, { status: 401 });
  }

  try {
    const body = (await req.json().catch(() => ({}))) as { _type?: string };
    const docType = body._type;
    const tags = docType && TYPE_TO_TAG[docType]
      ? TYPE_TO_TAG[docType]
      : ["records", "spaces", "studio", "care", "settings"];

    for (const tag of tags) {
      revalidateTag(tag);
    }
    revalidatePath("/");

    return NextResponse.json({
      revalidated: true,
      tags,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[POST /api/revalidate] Error:", err);
    return NextResponse.json({ error: "Revalidation failed" }, { status: 500 });
  }
}
