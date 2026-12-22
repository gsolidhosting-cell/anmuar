import { NextResponse } from "next/server";
import { getLiveInventoryMap } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  const map = await getLiveInventoryMap();
  const inventory = Object.fromEntries(map.entries());

  return NextResponse.json({
    inventory,
    syncedAt: new Date().toISOString(),
  });
}
