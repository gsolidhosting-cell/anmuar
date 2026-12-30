export type AccentColor = "cobalt" | "ochre" | "crimson" | "emerald" | "magenta";

export type RecordFormat = "LP" | '12"' | "limited" | "digital";

export type InventoryStatus = "in_stock" | "preorder" | "sold_out";

export type PurchaseMode = "external_digital" | "direct_vinyl" | "both";

export interface TrackItem {
  id: string;
  position: string;
  title: string;
  duration: string;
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
  id: string;
  slug: string;
  catalogNumber: string;
  sku: string;
  purchaseMode: PurchaseMode;
  title: string;
  artist: string;
  format: RecordFormat;
  formatLabel: string;
  formatLabelEs?: string;
  visualArtist?: string;
  editionNote?: string;
  releaseDate: string;
  year: number;
  coverUrl: string;
  accentColor: AccentColor;
  description: string;
  descriptionEs?: string;
  pressingDetails: string;
  pressingDetailsEs?: string;
  cutSpeed?: "33 RPM" | "45 RPM" | "24-bit WAV";
  sonicTags?: string[];
  stockists?: string[];
  smartLinkUrl?: string;
  soundcloudUrl?: string;
  bandcampUrl?: string;
  beatportUrl?: string;
  junoUrl?: string;
  spotifyUrl?: string;
  discogsUrl?: string;
  tracklist: TrackItem[];
  order: number;
  featured?: boolean;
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
  series?: string;
  kind: "mix" | "live_set" | "podcast" | "track";
  permalink_url: string;
  duration_ms: number;
  artwork_url: string;
  waveform_url: string;
  waveform_bars: number[];
  created_at: string;
  fallbackAudioUrl?: string;
  location?: string;
  bpmRange?: string;
}

export interface SpaceProject {
  id: string;
  slug: string;
  code: string;
  title: string;
  titleEs?: string;
  venue: string;
  location: string;
  locationEs?: string;
  year: string;
  typology: string;
  accentColor: AccentColor;
  summary: string;
  summaryEs?: string;
  curatorialNotes: string;
  curatorialNotesEs?: string;
  imageUrl: string;
  videoUrl?: string;
  soundcloudUrl?: string;
  sessionDuration?: string;
  spotifyPlaylistUrl?: string;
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

export interface PartnerLogoItem {
  id?: string;
  name: string;
  src: string;
  href: string;
  heightClass: string;
}

export interface EventDate {
  id: string;
  date: string;
  title: string;
  venue: string;
  city: string;
  kind: "showcase" | "listening" | "residency";
  ticketUrl: string;
}

export interface StudioProject {
  id: string;
  slug: string;
  code: string;
  title: string;
  titleEs?: string;
  client: string;
  discipline: string;
  disciplineEs?: string;
  year: string;
  accentColor: AccentColor;
  summary: string;
  summaryEs?: string;
  processNotes: string;
  deliverables: string[];
  deliverablesEs?: string[];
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
  code: string;
  category: "vinyl-care" | "conservation" | "conscious-listening" | "anmuar-care";
  categoryLabel: string;
  categoryLabelEs?: string;
  title: string;
  titleEs?: string;
  readingTime: string;
  accentColor: AccentColor;
  summary: string;
  summaryEs?: string;
  principles: string[];
  principlesEs?: string[];
  protocol: {
    step: string;
    detail: string;
  }[];
  protocolEs?: {
    step: string;
    detail: string;
  }[];
  footnote?: string;
  footnoteEs?: string;
}

export interface SiteSettings {
  siteTitle: string;
  tagline: string;
  manifesto: string;
  maintenanceMode?: boolean;
  showRecordFilters?: boolean;
  showUpcomingDates?: boolean;
  showStudioSection?: boolean;
  showStudioProjects?: boolean;
  showCareGuides?: boolean;
  homeIntroEn?: string;
  homeIntroEs?: string;
  spaceIntroEn?: string;
  spaceIntroEs?: string;
  studioBodyEn?: string;
  studioBodyEs?: string;
  careBodyEn?: string;
  careBodyEs?: string;
  heroHeadlineEn?: string;
  heroHeadlineEs?: string;
  heroSublineEn?: string;
  heroSublineEs?: string;
  heroVideoUrl: string;
  heroPosterUrl: string;
  enableDirectStore: boolean;
  soundcloudProfileUrl: string;
  instagramUrl?: string;
  bandcampUrl?: string;
  beatportUrl?: string;
  discogsUrl?: string;
  residentAdvisorUrl?: string;
  contactEmail: string;
  demosEmail?: string;
  bookingEmail: string;
  pressEmail: string;
  location: string;
  demosRuleEn?: string;
  demosRuleEs?: string;
}

export type AudioSourceType = "direct" | "soundcloud";

export interface AudioTrack {
  id: string;
  sourceType: AudioSourceType;
  title: string;
  artist: string;
  catalogRef?: string;
  artworkUrl: string;
  accentColor: AccentColor;
  durationSec: number;
  srcUrl: string;
  fallbackSrcUrl?: string;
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
