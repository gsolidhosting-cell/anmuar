import { NextResponse } from "next/server";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";

export const runtime = "nodejs";

const BUCKET = "anmuar-media";
const MAX_BYTES = 50 * 1024 * 1024; // 50 MB

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export async function POST(req: Request) {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { ok: false, error: "Supabase no está configurado en el servidor." },
      { status: 503 }
    );
  }

  const formData = await req.formData();
  const file = formData.get("file");
  const folderRaw = String(formData.get("folder") || "uploads");
  const folder = folderRaw.replace(/[^a-z0-9_-]/gi, "").slice(0, 32) || "uploads";

  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "No se recibió ningún archivo." },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { ok: false, error: "El archivo supera el límite de 50 MB." },
      { status: 400 }
    );
  }

  // Ensure public bucket exists
  const { data: buckets } = await admin.storage.listBuckets();
  const exists = buckets?.some((b) => b.id === BUCKET || b.name === BUCKET);
  if (!exists) {
    await admin.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_BYTES,
    });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const path = `${folder}/${Date.now()}-${sanitizeFilename(file.name)}`;

  const { error: uploadErr } = await admin.storage
    .from(BUCKET)
    .upload(path, buffer, {
      contentType: file.type || "application/octet-stream",
      upsert: false,
    });

  if (uploadErr) {
    return NextResponse.json(
      { ok: false, error: uploadErr.message },
      { status: 500 }
    );
  }

  const { data: urlData } = admin.storage.from(BUCKET).getPublicUrl(path);
  return NextResponse.json({
    ok: true,
    url: urlData.publicUrl,
    path,
  });
}
