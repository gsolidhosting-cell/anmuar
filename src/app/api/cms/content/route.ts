import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import {
  getCmsStateUncached,
  getDefaultCmsPayload,
  saveCmsPayload,
  type CmsPayload,
} from "@/lib/cms";
import { isSupabaseAdminConfigured } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  if (searchParams.get("defaults") === "1") {
    return NextResponse.json({
      data: getDefaultCmsPayload(),
    });
  }

  const state = await getCmsStateUncached();
  return NextResponse.json({
    data: state.payload,
    source: state.source,
    updatedAt: state.updatedAt,
    tableMissing: Boolean(state.tableMissing),
    supabaseConnected: isSupabaseAdminConfigured() && !state.tableMissing,
  });
}

export async function PUT(req: Request) {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  let body: { data?: CmsPayload };
  try {
    body = (await req.json()) as { data?: CmsPayload };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Payload JSON inválido." },
      { status: 400 }
    );
  }

  if (!body?.data || typeof body.data !== "object") {
    return NextResponse.json(
      { ok: false, error: "Falta el objeto data para guardar." },
      { status: 400 }
    );
  }

  const result = await saveCmsPayload(body.data);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: result.error,
        tableMissing: Boolean(result.tableMissing),
      },
      { status: result.tableMissing ? 503 : 500 }
    );
  }

  revalidateTag("cms");
  revalidatePath("/", "layout");
  revalidatePath("/");

  return NextResponse.json({
    ok: true,
    updatedAt: result.updatedAt,
  });
}
