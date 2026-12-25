import { NextResponse } from "next/server";
import {
  CMS_SESSION_COOKIE,
  createSessionToken,
  getSessionCookieOptions,
  isCmsAuthenticated,
  isUsingDefaultCmsPassword,
  verifyPassword,
} from "@/lib/cms-auth";

export const runtime = "nodejs";

export async function GET() {
  const authenticated = await isCmsAuthenticated();
  return NextResponse.json({
    authenticated,
    usingDefaultPassword: isUsingDefaultCmsPassword(),
  });
}

export async function POST(req: Request) {
  let body: { password?: string };
  try {
    body = (await req.json()) as { password?: string };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Cuerpo JSON inválido." },
      { status: 400 }
    );
  }

  const password = typeof body.password === "string" ? body.password.trim() : "";
  if (!password || !verifyPassword(password)) {
    return NextResponse.json(
      { ok: false, error: "Contraseña incorrecta." },
      { status: 401 }
    );
  }

  const token = createSessionToken();
  const res = NextResponse.json({
    ok: true,
    usingDefaultPassword: isUsingDefaultCmsPassword(),
  });
  res.cookies.set(CMS_SESSION_COOKIE, token, getSessionCookieOptions());
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(CMS_SESSION_COOKIE, "", {
    ...getSessionCookieOptions(),
    maxAge: 0,
  });
  return res;
}
