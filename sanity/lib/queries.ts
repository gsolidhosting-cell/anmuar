import { groq } from "next-sanity";
import { sanityClient, isSanityConfigured } from "./client";
import type {
  AccentColor,
  CareGuide,
  EventDate,
  PurchaseMode,
  RecordFormat,
  SiteSettings,
  SpaceProject,
  StudioProject,
  TrackItem,
} from "@/types/anmuar";

// ---------------------------------------------------------------------------
// GROQ Queries (Full CMS Coverage — EN + ES, Digital Stores, Direct Uploads)
// ---------------------------------------------------------------------------

export const RECORDS_QUERY = groq`
  *[_type == "record"] | order(order asc, catalogNumber desc) {
    "id": _id,
    "slug": slug.current,
    catalogNumber,
    sku,
    "purchaseMode": coalesce(purchaseMode, "external_digital"),
    title,
    artist,
    format,
    formatLabel,
    formatLabelEs,
    editionNote,
    releaseDate,
    "coverUrl": coverImage.asset->url,
    accentColor,
    description,
    descriptionEs,
    pressingDetails,
    pressingDetailsEs,
    cutSpeed,
    sonicTags,
    stockists,
    soundcloudUrl,
    bandcampUrl,
    beatportUrl,
    junoUrl,
    spotifyUrl,
    discogsUrl,
    featured,
    order,
    tracklist[] {
      "id": _key,
      position,
      title,
      duration,
      durationSec,
      "previewUrl": coalesce(previewFile.asset->url, previewUrl, ""),
      bpm
    }
  }
`;

export const SPACES_QUERY = groq`
  *[_type == "space"] | order(order asc) {
    "id": _id,
    "slug": slug.current,
    code,
    title,
    titleEs,
    venue,
    location,
    year,
    typology,
    accentColor,
    summary,
    summaryEs,
    curatorialNotes,
    curatorialNotesEs,
    "imageUrl": coverImage.asset->url,
    specs {
      acousticSystem,
      channels,
      programCycle,
      surfaceArea
    },
    moodAudio {
      title,
      duration,
      durationSec,
      "url": coalesce(audioFile.asset->url, url, "")
    }
  }
`;

export const PARTNER_LOGOS_QUERY = groq`
  *[_type == "partnerLogo"] | order(order asc) {
    "id": _id,
    name,
    "src": logoImage.asset->url,
    href,
    sizePreset
  }
`;

export const EVENT_DATES_QUERY = groq`
  *[_type == "eventDate"] | order(order asc, date asc) {
    "id": _id,
    date,
    title,
    venue,
    city,
    kind,
    ticketUrl
  }
`;

export const STUDIO_PROJECTS_QUERY = groq`
  *[_type == "studioProject"] | order(order asc) {
    "id": _id,
    "slug": slug.current,
    code,
    title,
    titleEs,
    client,
    discipline,
    disciplineEs,
    year,
    accentColor,
    summary,
    summaryEs,
    processNotes,
    deliverables,
    deliverablesEs,
    "imageUrl": coverImage.asset->url,
    audioExcerpt {
      title,
      duration,
      durationSec,
      "url": coalesce(audioFile.asset->url, url, "")
    }
  }
`;

export const CARE_GUIDES_QUERY = groq`
  *[_type == "careGuide"] | order(order asc) {
    "id": _id,
    "slug": slug.current,
    code,
    category,
    categoryLabel,
    categoryLabelEs,
    title,
    titleEs,
    readingTime,
    accentColor,
    summary,
    summaryEs,
    principles,
    principlesEs,
    protocol[] {
      step,
      detail
    },
    protocolEs[] {
      step,
      detail
    },
    footnote,
    footnoteEs
  }
`;

export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    siteTitle,
    tagline,
    heroHeadlineEn,
    heroHeadlineEs,
    heroSublineEn,
    heroSublineEs,
    "heroVideoUrl": coalesce(heroVideoFile.asset->url, heroVideoUrl),
    "heroPosterUrl": heroPosterImage.asset->url,
    enableDirectStore,
    soundcloudProfileUrl,
    instagramUrl,
    bandcampUrl,
    beatportUrl,
    discogsUrl,
    residentAdvisorUrl,
    contactEmail,
    bookingEmail,
    pressEmail,
    location,
    demosRuleEn,
    demosRuleEs
  }
`;

// ---------------------------------------------------------------------------
// Raw Sanity DTOs & Fetchers with Next.js ISR Tags
// ---------------------------------------------------------------------------

export interface SanityRecordDTO {
  id: string;
  slug: string;
  catalogNumber: string;
  sku: string;
  purchaseMode?: PurchaseMode;
  title: string;
  artist: string;
  format: RecordFormat;
  formatLabel: string;
  formatLabelEs?: string;
  editionNote?: string;
  releaseDate: string;
  coverUrl?: string | null;
  accentColor: AccentColor;
  description: string;
  descriptionEs?: string;
  pressingDetails?: string;
  pressingDetailsEs?: string;
  cutSpeed?: "33 RPM" | "45 RPM" | "24-bit WAV";
  sonicTags?: string[];
  stockists?: string[];
  soundcloudUrl?: string;
  bandcampUrl?: string;
  beatportUrl?: string;
  junoUrl?: string;
  spotifyUrl?: string;
  discogsUrl?: string;
  featured?: boolean;
  order: number;
  tracklist?: TrackItem[];
}

export interface SanityPartnerLogoDTO {
  id: string;
  name: string;
  src?: string | null;
  href: string;
  sizePreset?: "compact" | "standard" | "tall";
}

export async function fetchSanityRecords(): Promise<SanityRecordDTO[] | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<SanityRecordDTO[]>(
      RECORDS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["records"] } }
    );
  } catch (err) {
    console.warn("[Sanity] Falling back to seed records:", err);
    return null;
  }
}

export async function fetchSanitySpaces(): Promise<SpaceProject[] | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<SpaceProject[]>(
      SPACES_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["spaces"] } }
    );
  } catch {
    return null;
  }
}

export async function fetchSanityPartnerLogos(): Promise<SanityPartnerLogoDTO[] | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<SanityPartnerLogoDTO[]>(
      PARTNER_LOGOS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["spaces"] } }
    );
  } catch {
    return null;
  }
}

export async function fetchSanityEventDates(): Promise<EventDate[] | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<EventDate[]>(
      EVENT_DATES_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["spaces"] } }
    );
  } catch {
    return null;
  }
}

export async function fetchSanityStudioProjects(): Promise<StudioProject[] | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<StudioProject[]>(
      STUDIO_PROJECTS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["studio"] } }
    );
  } catch {
    return null;
  }
}

export async function fetchSanityCareGuides(): Promise<CareGuide[] | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<CareGuide[]>(
      CARE_GUIDES_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["care"] } }
    );
  } catch {
    return null;
  }
}

export async function fetchSanitySiteSettings(): Promise<Partial<SiteSettings> | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<Partial<SiteSettings>>(
      SITE_SETTINGS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["settings"] } }
    );
  } catch {
    return null;
  }
}
