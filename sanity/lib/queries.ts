import { groq } from "next-sanity";
import { sanityClient, isSanityConfigured } from "./client";
import type {
  AccentColor,
  CareGuide,
  RecordFormat,
  SiteSettings,
  SpaceProject,
  StudioProject,
  TrackItem,
} from "@/types/anmuar";

// ---------------------------------------------------------------------------
// GROQ Queries (Typed — includes soundcloudUrl & accentColor)
// ---------------------------------------------------------------------------

export const RECORDS_QUERY = groq`
  *[_type == "record"] | order(order asc, catalogNumber desc) {
    "id": _id,
    "slug": slug.current,
    catalogNumber,
    sku,
    title,
    artist,
    format,
    formatLabel,
    editionNote,
    releaseDate,
    "coverUrl": coverImage.asset->url,
    accentColor,
    description,
    pressingDetails,
    soundcloudUrl,
    featured,
    order,
    tracklist[] {
      "id": _key,
      position,
      title,
      duration,
      durationSec,
      previewUrl,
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
    venue,
    location,
    year,
    typology,
    accentColor,
    summary,
    curatorialNotes,
    "imageUrl": coverImage.asset->url,
    specs {
      acousticSystem,
      channels,
      programCycle,
      surfaceArea
    }
  }
`;

export const STUDIO_PROJECTS_QUERY = groq`
  *[_type == "studioProject"] | order(order asc) {
    "id": _id,
    "slug": slug.current,
    code,
    title,
    client,
    discipline,
    year,
    accentColor,
    summary,
    processNotes,
    deliverables,
    "imageUrl": coverImage.asset->url,
    audioExcerpt {
      title,
      duration,
      durationSec,
      url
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
    title,
    readingTime,
    accentColor,
    summary,
    principles,
    protocol[] {
      step,
      detail
    },
    footnote
  }
`;

export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    siteTitle,
    tagline,
    manifesto,
    heroVideoUrl,
    "heroPosterUrl": heroPosterImage.asset->url,
    soundcloudProfileUrl,
    contactEmail,
    bookingEmail,
    pressEmail,
    location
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
  title: string;
  artist: string;
  format: RecordFormat;
  formatLabel: string;
  editionNote?: string;
  releaseDate: string;
  coverUrl?: string | null;
  accentColor: AccentColor;
  description: string;
  pressingDetails?: string;
  soundcloudUrl?: string;
  featured?: boolean;
  order: number;
  tracklist?: TrackItem[];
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

export async function fetchSanitySiteSettings(): Promise<SiteSettings | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await sanityClient.fetch<SiteSettings>(
      SITE_SETTINGS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["settings"] } }
    );
  } catch {
    return null;
  }
}
