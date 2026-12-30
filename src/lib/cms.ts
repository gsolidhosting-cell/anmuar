import { unstable_cache } from "next/cache";
import {
  PARTNER_LOGOS,
  SEED_CARE_GUIDES,
  SEED_DATES,
  SEED_RECORDS,
  SEED_SITE_SETTINGS,
  SEED_SOUNDCLOUD_ARCHIVE,
  SEED_SPACES,
  SEED_STUDIO_PROJECTS,
} from "@/data/seed";
import {
  getSupabaseAdminClient,
  getSupabasePublicClient,
} from "@/lib/supabase";
import type {
  CareGuide,
  EventDate,
  PartnerLogoItem,
  SiteSettings,
  SoundCloudFeedItem,
  SpaceProject,
  StudioProject,
  VinylRecord,
} from "@/types/anmuar";

export interface SeoSettings {
  siteName: string;
  companyName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogImageUrl: string;
  googleSiteVerification?: string;
  googleTagManagerId?: string;
  googleAnalyticsId?: string;
  googleAdsId?: string;
  googleAdsContactLabel?: string;
  metaPixelId?: string;
  tiktokPixelId?: string;
  enableStructuredData?: boolean;
}

export interface CmsPayload {
  seo: SeoSettings;
  settings: SiteSettings;
  records: VinylRecord[];
  soundcloudItems: SoundCloudFeedItem[];
  spaces: SpaceProject[];
  partnerLogos: PartnerLogoItem[];
  eventDates: EventDate[];
  studioProjects: StudioProject[];
  careGuides: CareGuide[];
}

export function getDefaultCmsPayload(): CmsPayload {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anmuar.com";
  return {
    seo: {
      siteName: "ANMUAR",
      companyName: "ANMUAR — Animals · Music · Art",
      metaTitle: "ANMUAR — Records, Spaces, Studio & Care",
      metaDescription:
        "Independent creative platform for electronic music, digital & vinyl editions, spatial acoustic curation, sonic direction, and animal stewardship.",
      keywords:
        "ANMUAR, electronic music label, deep minimal, Bandcamp, Beatport, spatial acoustics, sonic direction, SoundCloud archive",
      canonicalUrl: siteUrl,
      ogImageUrl: "/artworks/anmuar3.jpg",
      googleSiteVerification: "",
      googleTagManagerId: "",
      googleAnalyticsId: "",
      googleAdsId: "",
      googleAdsContactLabel: "",
      metaPixelId: "",
      tiktokPixelId: "",
      enableStructuredData: true,
    },
    settings: SEED_SITE_SETTINGS,
    records: SEED_RECORDS,
    soundcloudItems: SEED_SOUNDCLOUD_ARCHIVE,
    spaces: SEED_SPACES,
    partnerLogos: PARTNER_LOGOS,
    eventDates: SEED_DATES,
    studioProjects: SEED_STUDIO_PROJECTS,
    careGuides: SEED_CARE_GUIDES,
  };
}

function mergeCmsPayload(raw: Partial<CmsPayload> | null | undefined): CmsPayload {
  const defaults = getDefaultCmsPayload();
  if (!raw || typeof raw !== "object") return defaults;

  const hasLegacyPlaceholderRecords =
    Array.isArray(raw.records) &&
    raw.records.some(
      (r) =>
        r?.slug === "anm-052-liminal-horizon" ||
        r?.slug === "anmuar002-solar-drift"
    );

  const hasLegacySpotifySpaces =
    Array.isArray(raw.spaces) &&
    raw.spaces.some((s) =>
      s?.spotifyPlaylistUrl?.includes("open.spotify.com/playlist/37i9dQZF1DX")
    );

  return {
    seo: { ...defaults.seo, ...(raw.seo ?? {}) },
    settings: { ...defaults.settings, ...(raw.settings ?? {}) },
    records:
      Array.isArray(raw.records) &&
      raw.records.length > 0 &&
      !hasLegacyPlaceholderRecords
        ? raw.records
        : defaults.records,
    soundcloudItems:
      Array.isArray(raw.soundcloudItems) && raw.soundcloudItems.length > 0
        ? raw.soundcloudItems
        : defaults.soundcloudItems,
    spaces:
      Array.isArray(raw.spaces) &&
      raw.spaces.length > 0 &&
      !hasLegacySpotifySpaces
        ? raw.spaces
        : defaults.spaces,
    partnerLogos:
      Array.isArray(raw.partnerLogos) && raw.partnerLogos.length > 0
        ? raw.partnerLogos
        : defaults.partnerLogos,
    eventDates:
      Array.isArray(raw.eventDates) && raw.eventDates.length > 0
        ? raw.eventDates
        : defaults.eventDates,
    studioProjects:
      Array.isArray(raw.studioProjects) && raw.studioProjects.length > 0
        ? raw.studioProjects
        : defaults.studioProjects,
    careGuides:
      Array.isArray(raw.careGuides) && raw.careGuides.length > 0
        ? raw.careGuides
        : defaults.careGuides,
  };
}

async function fetchRawCmsRow(): Promise<{
  payload: CmsPayload;
  source: "supabase" | "seed";
  updatedAt: string | null;
  tableMissing?: boolean;
}> {
  const client = getSupabaseAdminClient() ?? getSupabasePublicClient();
  if (!client) {
    return { payload: getDefaultCmsPayload(), source: "seed", updatedAt: null };
  }

  try {
    const { data, error } = await client
      .from("site_content")
      .select("data, updated_at")
      .eq("key", "main")
      .maybeSingle();

    if (error) {
      const missing =
        error.code === "42P01" ||
        error.message?.toLowerCase().includes("site_content");
      return {
        payload: getDefaultCmsPayload(),
        source: "seed",
        updatedAt: null,
        tableMissing: missing,
      };
    }

    if (!data?.data) {
      return {
        payload: getDefaultCmsPayload(),
        source: "supabase",
        updatedAt: null,
      };
    }

    return {
      payload: mergeCmsPayload(data.data as Partial<CmsPayload>),
      source: "supabase",
      updatedAt: data.updated_at ?? null,
    };
  } catch {
    return { payload: getDefaultCmsPayload(), source: "seed", updatedAt: null };
  }
}

export const getCmsPayloadCached = unstable_cache(
  async () => {
    const res = await fetchRawCmsRow();
    return res.payload;
  },
  ["anmuar-cms-main"],
  { revalidate: 60, tags: ["cms"] }
);

export async function getCmsStateUncached() {
  return fetchRawCmsRow();
}

export async function saveCmsPayload(payload: CmsPayload): Promise<{
  ok: boolean;
  updatedAt?: string;
  error?: string;
  tableMissing?: boolean;
}> {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return {
      ok: false,
      error:
        "Supabase Service Role Key no está configurada en el servidor (SUPABASE_SERVICE_ROLE_KEY).",
    };
  }

  const normalized = mergeCmsPayload(payload);

  const { data, error } = await admin
    .from("site_content")
    .upsert(
      {
        key: "main",
        data: normalized,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    )
    .select("updated_at")
    .single();

  if (error) {
    const missing =
      error.code === "42P01" ||
      error.message?.toLowerCase().includes("site_content");
    return {
      ok: false,
      tableMissing: missing,
      error: missing
        ? "Falta ejecutar la migración 003_cms_content.sql en el SQL Editor de Supabase."
        : error.message,
    };
  }

  return { ok: true, updatedAt: data?.updated_at ?? new Date().toISOString() };
}
