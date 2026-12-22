import { NextResponse } from "next/server";
import { SEED_SOUNDCLOUD_ARCHIVE } from "@/data/seed";
import type { SoundCloudFeedItem } from "@/types/anmuar";

// ISR hourly revalidation for SoundCloud archive synchronization
export const revalidate = 3600;

interface SoundCloudFeedResponse {
  profileUrl: string;
  syncedAt: string;
  source: "live" | "curated_fallback";
  items: SoundCloudFeedItem[];
}

function deterministicBars(idStr: string, count = 64): number[] {
  let hash = 0;
  for (let i = 0; i < idStr.length; i++) {
    hash = (hash << 5) - hash + idStr.charCodeAt(i);
    hash |= 0;
  }
  const seed = Math.abs(hash % 97) + 1;
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    const x = i * 0.29 + seed * 0.17;
    const env = Math.sin((i / (count - 1)) * Math.PI);
    const val = 0.25 + 0.45 * Math.abs(Math.sin(x * 1.3)) + 0.28 * Math.abs(Math.cos(x * 2.7)) * env;
    bars.push(Number(Math.min(0.96, Math.max(0.15, val)).toFixed(2)));
  }
  return bars;
}

function inferKind(title: string): SoundCloudFeedItem["kind"] {
  const lower = title.toLowerCase();
  if (lower.includes("live")) return "live_set";
  if (lower.includes("podcast") || lower.includes("episode")) return "podcast";
  if (lower.includes("mix") || lower.includes("set") || lower.includes("session")) return "mix";
  return "track";
}

/**
 * Attempts to read public track hydration metadata from the SoundCloud profile page
 * (or SoundCloud oEmbed / RSS) without requiring private OAuth credentials.
 */
async function fetchLiveSoundCloudTracks(
  profileUrl: string
): Promise<SoundCloudFeedItem[] | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(`${profileUrl.replace(/\/$/, "")}/tracks`, {
      headers: {
        "User-Agent": "ANMUAR-Archival-Sync/1.0 (+https://anmuar.com)",
        Accept: "text/html,application/xhtml+xml",
      },
      next: { revalidate: 3600 },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) return null;
    const html = await res.text();

    // Parse window.__sc_hydration JSON payload embedded in public SoundCloud pages
    const match = html.match(/window\.__sc_hydration\s*=\s*(\[[\s\S]*?\]);<\/script>/);
    if (!match?.[1]) return null;

    const hydration = JSON.parse(match[1]) as Array<{
      hydratable?: string;
      data?: Record<string, unknown>;
    }>;

    const extracted: SoundCloudFeedItem[] = [];

    for (const entry of hydration) {
      if (entry.hydratable === "sound" && entry.data) {
        const d = entry.data;
        const id = String(d.id ?? "");
        const title = String(d.title ?? "").trim();
        const permalink = String(d.permalink_url ?? "");
        if (!id || !title || !permalink) continue;

        const kind = inferKind(title);
        extracted.push({
          id: `sc-${id}`,
          title,
          artist:
            typeof (d.user as { username?: string } | undefined)?.username === "string"
              ? (d.user as { username: string }).username
              : "ANMUAR",
          series:
            kind === "live_set"
              ? "LIVE SET"
              : kind === "podcast"
              ? "ANMUAR PODCAST"
              : "ARCHIVAL MIX",
          kind,
          permalink_url: permalink,
          duration_ms: Number(d.duration ?? 0),
          artwork_url:
            typeof d.artwork_url === "string" && d.artwork_url
              ? d.artwork_url.replace("-large", "-t500x500")
              : "/artworks/anmuar3.jpg",
          waveform_url: typeof d.waveform_url === "string" ? d.waveform_url : "",
          waveform_bars: deterministicBars(id),
          created_at:
            typeof d.created_at === "string" ? d.created_at : new Date().toISOString(),
          fallbackAudioUrl: "/audio/anm-052-a1.wav",
        });
      }
    }

    return extracted.length > 0 ? extracted.slice(0, 12) : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const profileUrl =
    process.env.SOUNDCLOUD_PROFILE_URL || "https://soundcloud.com/anmuar-records";

  const liveItems = await fetchLiveSoundCloudTracks(profileUrl);

  const payload: SoundCloudFeedResponse = {
    profileUrl,
    syncedAt: new Date().toISOString(),
    source: liveItems ? "live" : "curated_fallback",
    items: liveItems ?? SEED_SOUNDCLOUD_ARCHIVE,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
