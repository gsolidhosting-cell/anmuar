export type AccentColor = "cobalt" | "ochre" | "crimson" | "emerald" | "magenta";

export type RecordFormat = "LP" | '12"' | "limited" | "digital";

export type InventoryStatus = "in_stock" | "preorder" | "sold_out";

export interface TrackItem {
  id: string;
  position: string; // e.g., "A1", "A2", "B1"
  title: string;
  duration: string; // e.g., "06:42"
  durationSec: number;
  previewUrl: string;
  bpm?: number;
}

export interface InventoryRecord {
  id: string;
  sanity_record_id: string;
  sku: string;
  price_cents: number;
  currency: string;
  stock_qty: number;
  reserved_qty: number;
  status: InventoryStatus;
  updated_at?: string;
}

export interface VinylRecord {
  id: string; // sanity_record_id
  slug: string;
  catalogNumber: string; // e.g., ANM-052
  sku: string; // e.g., ANM-052-LP
  title: string;
  artist: string;
  format: RecordFormat;
  formatLabel: string; // e.g., "180g Gatefold LP", '12" Heavyweight Vinyl'
  editionNote?: string; // e.g., "Hand-numbered 300 copies"
  releaseDate: string; // YYYY-MM-DD
  year: number;
  coverUrl: string;
  accentColor: AccentColor;
  description: string;
  pressingDetails: string;
  cutSpeed?: "33 RPM" | "45 RPM" | "24-bit WAV";
  sonicTags?: string[];
  stockists?: string[];
  soundcloudUrl?: string;
  bandcampUrl?: string;
  discogsUrl?: string;
  tracklist: TrackItem[];
  order: number;
  featured?: boolean;
  // Merged live transactional inventory from Supabase
  inventory: {
    inventoryId: string;
    priceCents: number;
    currency: string;
    stockQty: number;
    reservedQty: number;
    status: InventoryStatus;
  };
}

export interface SoundCloudFeedItem {
  id: string;
  title: string;
  artist?: string;
  series?: string; // e.g., "ANMUAR PODCAST", "LIVE AT SALA", "ARCHIVAL MIX"
  kind: "mix" | "live_set" | "podcast" | "track";
  permalink_url: string;
  duration_ms: number;
  artwork_url: string;
  waveform_url: string;
  waveform_bars: number[]; // Normalized 0..1 values for monochrome renderer
  created_at: string;
  fallbackAudioUrl?: string;
  location?: string;
  bpmRange?: string;
}

export interface SpaceProject {
  id: string;
  slug: string;
  code: string; // e.g., "SPC-01"
  title: string;
  venue: string;
  location: string;
  year: string;
  typology: string; // e.g., "Spatial Sound Installation", "Hospitality Soundscape"
  accentColor: AccentColor;
  summary: string;
  curatorialNotes: string;
  imageUrl: string;
  specs: {
    acousticSystem: string;
    channels: string;
    programCycle: string;
    surfaceArea: string;
  };
  moodAudio?: {
    title: string;
    duration: string;
    durationSec: number;
    url: string;
  };
}

export interface EventDate {
  id: string;
  date: string; // YYYY.MM.DD
  title: string;
  venue: string;
  city: string;
  kind: "showcase" | "listening" | "residency";
  ticketUrl: string;
}

export interface StudioProject {
  id: string;
  slug: string;
  code: string; // e.g., "STD-01"
  title: string;
  client: string;
  discipline: string;
  year: string;
  accentColor: AccentColor;
  summary: string;
  processNotes: string;
  deliverables: string[];
  imageUrl: string;
  audioExcerpt?: {
    title: string;
    duration: string;
    durationSec: number;
    url: string;
  };
}

export interface CareGuide {
  id: string;
  slug: string;
  code: string; // e.g., "CRE-01"
  category: "vinyl-care" | "conservation" | "conscious-listening" | "anmuar-care";
  categoryLabel: string;
  title: string;
  readingTime: string;
  accentColor: AccentColor;
  summary: string;
  principles: string[];
  protocol: {
    step: string;
    detail: string;
  }[];
  footnote?: string;
}

export interface SiteSettings {
  siteTitle: string;
  tagline: string;
  manifesto: string;
  heroVideoUrl: string;
  heroPosterUrl: string;
  soundcloudProfileUrl: string;
  contactEmail: string;
  bookingEmail: string;
  pressEmail: string;
  location: string;
}

export type AudioSourceType = "direct" | "soundcloud";

export interface AudioTrack {
  id: string;
  sourceType: AudioSourceType;
  title: string;
  artist: string;
  catalogRef?: string; // e.g., ANM-052 or SC-014
  artworkUrl: string;
  accentColor: AccentColor;
  durationSec: number;
  srcUrl: string; // Direct audio file OR SoundCloud permalink_url
  fallbackSrcUrl?: string; // Optional direct fallback if SoundCloud iframe is blocked
  soundcloudPermalink?: string;
}

export interface CartItem {
  inventoryId: string;
  sanityRecordId: string;
  sku: string;
  catalogNumber: string;
  title: string;
  artist: string;
  formatLabel: string;
  coverUrl: string;
  accentColor: AccentColor;
  unitPriceCents: number;
  currency: string;
  quantity: number;
  maxStock: number;
}
