import type {
  CareGuide,
  EventDate,
  SiteSettings,
  SoundCloudFeedItem,
  SpaceProject,
  StudioProject,
  VinylRecord,
} from "@/types/anmuar";

// Deterministic waveform bar generator for clean monochrome archival bars
function makeWaveform(seed: number, count = 64): number[] {
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    const x = i * 0.27 + seed;
    const envelope = Math.sin((i / (count - 1)) * Math.PI);
    const wave =
      0.32 +
      0.38 * Math.abs(Math.sin(x * 1.4) * Math.cos(x * 0.65)) +
      0.28 * Math.abs(Math.sin(x * 3.1 + seed)) * envelope;
    bars.push(Number(Math.min(0.98, Math.max(0.14, wave)).toFixed(2)));
  }
  return bars;
}

export const SEED_SITE_SETTINGS: SiteSettings = {
  siteTitle: "ANMUAR",
  tagline: "Animals · Music · Art — Independent Sound & Cultural Platform",
  manifesto:
    "ANMUAR is an independent creative ecosystem exploring the resonance between electronic music, visual stillness, spatial acoustics, and animal care. Precision pressing, deep listening, zero noise.",
  heroHeadlineEn: "Resonance, stillness, and physical archive.",
  heroHeadlineEs: "Resonancia, quietud y archivo físico.",
  heroSublineEn: "Independent electronic label, spatial acoustics, and art platform.",
  heroSublineEs:
    "Sello independiente de música electrónica, curaduría acústica espacial y plataforma artística.",
  heroVideoUrl: "/video/hero-banner.mp4",
  heroPosterUrl: "/artworks/hero-banner.jpg",
  enableDirectStore: false,
  soundcloudProfileUrl: "https://soundcloud.com/anmuar-records",
  instagramUrl: "https://instagram.com",
  bandcampUrl: "https://bandcamp.com",
  beatportUrl: "https://www.beatport.com",
  discogsUrl: "https://discogs.com",
  residentAdvisorUrl: "https://ra.co",
  contactEmail: "hello@anmuar.com",
  bookingEmail: "booking@anmuar.com",
  pressEmail: "press@anmuar.com",
  location: "Madrid · Barcelona · Lisbon",
};

export const SEED_RECORDS: VinylRecord[] = [
  {
    id: "anm-052",
    slug: "anm-052-liminal-horizon",
    catalogNumber: "ANM-052",
    sku: "ANM-052-LP",
    purchaseMode: "external_digital",
    title: "Liminal Horizon",
    artist: "Kairo & Sora",
    format: "digital",
    formatLabel: "Digital EP · 24-bit WAV / AIFF",
    editionNote: "Distributed via Bandcamp & Beatport",
    releaseDate: "2026-11-14",
    year: 2026,
    coverUrl: "/artworks/anmuar3.jpg",
    accentColor: "cobalt",
    description:
      "Four extended deep-minimal movements recorded between Lisbon and Berlin. Analog dub chords dissolve into patient percussive lattices designed for both late-night rotary mixers and quiet domestic listening.",
    pressingDetails:
      "Mastered at Calyx Berlin · Lacquer cut at 45 RPM · 180g recycled virgin black vinyl",
    cutSpeed: "45 RPM",
    sonicTags: ["Deep Minimal", "Analog Dub", "Afterhours", "118–122 BPM"],
    stockists: ["Bandcamp", "Beatport", "Juno Download", "Traxsource"],
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    bandcampUrl: "https://bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    spotifyUrl: "https://open.spotify.com",
    discogsUrl: "https://discogs.com",
    featured: true,
    order: 1,
    tracklist: [
      {
        id: "anm-052-a1",
        position: "A1",
        title: "Liminal Horizon (Original Cut)",
        duration: "07:18",
        durationSec: 438,
        previewUrl: "/audio/anm-052-a1.wav",
        bpm: 120,
      },
      {
        id: "anm-052-a2",
        position: "A2",
        title: "Tide Geometry",
        duration: "06:44",
        durationSec: 404,
        previewUrl: "/audio/anm-051-a1.wav",
        bpm: 118,
      },
      {
        id: "anm-052-b1",
        position: "B1",
        title: "Glass Meridian (Dub Version)",
        duration: "08:05",
        durationSec: 485,
        previewUrl: "/audio/anm-050-a1.wav",
        bpm: 122,
      },
      {
        id: "anm-052-b2",
        position: "B2",
        title: "Afterlight Field",
        duration: "05:52",
        durationSec: 352,
        previewUrl: "/audio/anm-047-a1.wav",
        bpm: 108,
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000052",
      priceCents: 3200,
      currency: "EUR",
      stockQty: 42,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anm-051",
    slug: "anm-051-solar-drift",
    catalogNumber: "ANM-051",
    sku: "ANM-051-LTD",
    purchaseMode: "external_digital",
    title: "Solar Drift",
    artist: "Marta Vega",
    format: "limited",
    formatLabel: "Digital + Limited Art Edition",
    editionNote: "Preorder on Bandcamp · 15% ANMUAR Care",
    releaseDate: "2027-01-24",
    year: 2027,
    coverUrl: "/artworks/anmuar1.jpg",
    accentColor: "ochre",
    description:
      "A sculptural study in warm modular synthesis and polyrhythmic restraint. Pressed with an archival lithographic circular insert; 15% of net proceeds support ANMUAR Care shelter initiatives.",
    pressingDetails:
      "Half-speed mastered · Heavy matte 350gsm board · Numbered stamp on reverse",
    cutSpeed: "33 RPM",
    sonicTags: ["Modular Deep", "Polyrhythmic", "Listening", "115–118 BPM"],
    stockists: ["Bandcamp", "Beatport", "Boomkat"],
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    bandcampUrl: "https://bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    discogsUrl: "https://discogs.com",
    featured: true,
    order: 2,
    tracklist: [
      {
        id: "anm-051-a1",
        position: "A1",
        title: "Ochre Meridian",
        duration: "06:32",
        durationSec: 392,
        previewUrl: "/audio/anm-051-a1.wav",
        bpm: 118,
      },
      {
        id: "anm-051-a2",
        position: "A2",
        title: "Solstice Modulation",
        duration: "07:10",
        durationSec: 430,
        previewUrl: "/audio/anm-048-a1.wav",
        bpm: 115,
      },
      {
        id: "anm-051-b1",
        position: "B1",
        title: "Stillness Through Dust",
        duration: "09:14",
        durationSec: 554,
        previewUrl: "/audio/anm-047-a1.wav",
        bpm: 104,
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000051",
      priceCents: 3800,
      currency: "EUR",
      stockQty: 18,
      reservedQty: 0,
      status: "preorder",
    },
  },
  {
    id: "anm-050",
    slug: "anm-050-subterranean-dubs",
    catalogNumber: "ANM-050",
    sku: "ANM-050-12",
    purchaseMode: "external_digital",
    title: "Subterranean Dubs EP",
    artist: "Nuno Alves",
    format: "digital",
    formatLabel: "Digital Club EP · WAV / MP3",
    editionNote: "Available on Beatport & Bandcamp",
    releaseDate: "2026-09-18",
    year: 2026,
    coverUrl: "/artworks/anm-050.jpg",
    accentColor: "emerald",
    description:
      "Precision club architecture built around spring-reverb delays, micro-house swing, and crisp sub-bass pressure. Engineered for high-headroom sound systems.",
    pressingDetails: 'Cut loud at 45 RPM · 180g 12" · Anti-static archival inner',
    cutSpeed: "45 RPM",
    sonicTags: ["Micro-House", "Club Tool", "Dub Techno", "124 BPM"],
    stockists: ["Beatport", "Bandcamp", "Juno Download"],
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    bandcampUrl: "https://bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    junoUrl: "https://www.junodownload.com",
    discogsUrl: "https://discogs.com",
    order: 3,
    tracklist: [
      {
        id: "anm-050-a1",
        position: "A1",
        title: "Subterranean Dub I",
        duration: "06:58",
        durationSec: 418,
        previewUrl: "/audio/anm-050-a1.wav",
        bpm: 124,
      },
      {
        id: "anm-050-b1",
        position: "B1",
        title: "Basement Echoes (Tool)",
        duration: "06:12",
        durationSec: 372,
        previewUrl: "/audio/anm-049-a1.wav",
        bpm: 124,
      },
      {
        id: "anm-050-b2",
        position: "B2",
        title: "Subterranean Dub II (Beatless)",
        duration: "04:45",
        durationSec: 285,
        previewUrl: "/audio/anm-052-a1.wav",
        bpm: 120,
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000050",
      priceCents: 1900,
      currency: "EUR",
      stockQty: 27,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anm-049",
    slug: "anm-049-nocturne-04",
    catalogNumber: "ANM-049",
    sku: "ANM-049-12",
    purchaseMode: "external_digital",
    title: "Nocturne 04",
    artist: "Solarno",
    format: "digital",
    formatLabel: "Digital Single · Archival Cut",
    editionNote: "Stream & download via Bandcamp / Beatport",
    releaseDate: "2026-06-05",
    year: 2026,
    coverUrl: "/artworks/anm-049.jpg",
    accentColor: "crimson",
    description:
      "Hypnotic late-hour minimal techno sculpted from tape loops and resonant Buchla harmonics. Recorded live in one take during an overnight session in Barcelona.",
    pressingDetails: "300 copies · Sold out via direct mailorder & select stockists",
    cutSpeed: "45 RPM",
    sonicTags: ["Hypnotic Minimal", "Buchla", "Late Hour", "122–124 BPM"],
    stockists: ["Bandcamp", "Beatport"],
    bandcampUrl: "https://bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    discogsUrl: "https://discogs.com",
    order: 4,
    tracklist: [
      {
        id: "anm-049-a1",
        position: "A1",
        title: "Nocturne 04 (03:00 AM Mix)",
        duration: "07:40",
        durationSec: 460,
        previewUrl: "/audio/anm-049-a1.wav",
        bpm: 122,
      },
      {
        id: "anm-049-b1",
        position: "B1",
        title: "Crimson Strobe",
        duration: "06:24",
        durationSec: 384,
        previewUrl: "/audio/anm-050-a1.wav",
        bpm: 124,
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000049",
      priceCents: 2100,
      currency: "EUR",
      stockQty: 0,
      reservedQty: 0,
      status: "sold_out",
    },
  },
  {
    id: "anm-048",
    slug: "anm-048-fauna-and-resonance",
    catalogNumber: "ANM-048",
    sku: "ANM-048-LP",
    purchaseMode: "external_digital",
    title: "Fauna & Resonance Vol. II",
    artist: "Various Artists",
    format: "LP",
    formatLabel: "Digital Compilation · Lossless",
    editionNote: "ANMUAR Care Benefit Release",
    releaseDate: "2026-03-21",
    year: 2026,
    coverUrl: "/artworks/anmuar2.jpg",
    accentColor: "magenta",
    description:
      "Eight international sound artists weave field recordings of Iberian wildlife with organic electronic percussion. Dedicated to our core pillar of animal welfare and sanctuary preservation.",
    pressingDetails: "Double 180g LP · Gatefold archival typography · Booklet included",
    cutSpeed: "33 RPM",
    sonicTags: ["Organic Electronic", "Field Recordings", "Benefit Edition"],
    stockists: ["Bandcamp", "Beatport", "Spotify"],
    bandcampUrl: "https://bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    spotifyUrl: "https://open.spotify.com",
    discogsUrl: "https://discogs.com",
    order: 5,
    tracklist: [
      {
        id: "anm-048-a1",
        position: "A1",
        title: "Lumen — Dawn Chorus (Field Study)",
        duration: "06:15",
        durationSec: 375,
        previewUrl: "/audio/anm-048-a1.wav",
        bpm: 115,
      },
      {
        id: "anm-048-b1",
        position: "B1",
        title: "C. Morales — Nocturnal Migration",
        duration: "07:02",
        durationSec: 422,
        previewUrl: "/audio/anm-051-a1.wav",
        bpm: 118,
      },
      {
        id: "anm-048-c1",
        position: "C1",
        title: "Sora — Sanctuary Pulse",
        duration: "08:11",
        durationSec: 491,
        previewUrl: "/audio/anm-052-a1.wav",
        bpm: 120,
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000048",
      priceCents: 3400,
      currency: "EUR",
      stockQty: 14,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anm-047",
    slug: "anm-047-stillness-field",
    catalogNumber: "ANM-047",
    sku: "ANM-047-DGTL",
    purchaseMode: "external_digital",
    title: "Stillness Field",
    artist: "H. Kowalski",
    format: "digital",
    formatLabel: "24-bit WAV + FLAC Digital Archive",
    editionNote: "Includes PDF Liner Monograph",
    releaseDate: "2026-01-12",
    year: 2026,
    coverUrl: "/artworks/anm-047.jpg",
    accentColor: "cobalt",
    description:
      "Ambient spatial electronics and electro-acoustic drones composed specifically for architectural listening environments. Delivered lossless at 24-bit/48kHz.",
    pressingDetails: "Lossless WAV/FLAC download · Mastered for spatial playback",
    cutSpeed: "24-bit WAV",
    sonicTags: ["Ambient", "Spatial Electronics", "Listening Room"],
    stockists: ["Bandcamp", "Beatport", "Spotify"],
    bandcampUrl: "https://bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    spotifyUrl: "https://open.spotify.com",
    order: 6,
    tracklist: [
      {
        id: "anm-047-01",
        position: "01",
        title: "Stillness Field I",
        duration: "08:22",
        durationSec: 502,
        previewUrl: "/audio/anm-047-a1.wav",
        bpm: 104,
      },
      {
        id: "anm-047-02",
        position: "02",
        title: "Quiet Meridian",
        duration: "06:49",
        durationSec: 409,
        previewUrl: "/audio/studio-excerpt-02.wav",
        bpm: 98,
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000047",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
];

export const SEED_SOUNDCLOUD_ARCHIVE: SoundCloudFeedItem[] = [
  {
    id: "sc-anm-014",
    title: "ANMUAR Podcast 014 — Kairo (Deep Minimal & Dub Vinyl Session)",
    artist: "Kairo",
    series: "ANMUAR PODCAST",
    kind: "podcast",
    permalink_url: "https://soundcloud.com/anmuar-records",
    duration_ms: 3842000, // 64:02
    artwork_url: "/artworks/anmuar3.jpg",
    waveform_url: "",
    waveform_bars: makeWaveform(1.1),
    created_at: "2026-11-28T19:00:00Z",
    fallbackAudioUrl: "/audio/anm-052-a1.wav",
    location: "Lisbon",
    bpmRange: "118–123 BPM",
  },
  {
    id: "sc-anm-live-09",
    title: "ANMUAR Live Set 09 — Marta Vega at Casa Terra Pavilion",
    artist: "Marta Vega",
    series: "LIVE SET",
    kind: "live_set",
    permalink_url: "https://soundcloud.com/anmuar-records",
    duration_ms: 4695000, // 78:15
    artwork_url: "/artworks/anmuar1.jpg",
    waveform_url: "",
    waveform_bars: makeWaveform(2.4),
    created_at: "2026-10-19T22:30:00Z",
    fallbackAudioUrl: "/audio/anm-051-a1.wav",
    location: "Lisbon · Live",
    bpmRange: "116–124 BPM",
  },
  {
    id: "sc-anm-013",
    title: "ANMUAR Podcast 013 — Nuno Alves (All-Vinyl Rotary Mix)",
    artist: "Nuno Alves",
    series: "ANMUAR PODCAST",
    kind: "mix",
    permalink_url: "https://soundcloud.com/anmuar-records",
    duration_ms: 3510000, // 58:30
    artwork_url: "/artworks/anm-050.jpg",
    waveform_url: "",
    waveform_bars: makeWaveform(3.7),
    created_at: "2026-09-11T17:00:00Z",
    fallbackAudioUrl: "/audio/anm-050-a1.wav",
    location: "Porto",
    bpmRange: "122–126 BPM",
  },
  {
    id: "sc-anm-live-08",
    title: "ANMUAR Live Set 08 — Solarno (Nocturne Modular Performance)",
    artist: "Solarno",
    series: "LIVE SET",
    kind: "live_set",
    permalink_url: "https://soundcloud.com/anmuar-records",
    duration_ms: 3188000, // 53:08
    artwork_url: "/artworks/anm-049.jpg",
    waveform_url: "",
    waveform_bars: makeWaveform(5.2),
    created_at: "2026-07-29T23:00:00Z",
    fallbackAudioUrl: "/audio/anm-049-a1.wav",
    location: "Barcelona · Live",
    bpmRange: "120–125 BPM",
  },
  {
    id: "sc-anm-012",
    title: "ANMUAR Archival Mix 012 — H. Kowalski (Spatial Listening Study)",
    artist: "H. Kowalski",
    series: "ARCHIVAL MIX",
    kind: "mix",
    permalink_url: "https://soundcloud.com/anmuar-records",
    duration_ms: 4120000, // 68:40
    artwork_url: "/artworks/anmuar2.jpg",
    waveform_url: "",
    waveform_bars: makeWaveform(6.8),
    created_at: "2026-05-14T15:00:00Z",
    fallbackAudioUrl: "/audio/anm-047-a1.wav",
    location: "Berlin",
    bpmRange: "96–112 BPM",
  },
];

export interface PartnerLogo {
  name: string;
  src: string;
  href: string;
  heightClass: string;
}

export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: "Nubel, Museo Reina Sofía",
    src: "/logos/nubel.svg",
    href: "https://nubel.es/",
    heightClass: "h-5 sm:h-7",
  },
  {
    name: "Azotea del Círculo de Bellas Artes",
    src: "/logos/azotea.svg",
    href: "https://azoteadelcirculo.azoteagrupo.com/",
    heightClass: "h-9 sm:h-12",
  },
  {
    name: "Lovo Bar",
    src: "/logos/lovo-bar.png",
    href: "https://lovobar.com/",
    heightClass: "h-8 sm:h-11",
  },
  {
    name: "Aarde",
    src: "/logos/aarde.png",
    href: "https://aarde.es/",
    heightClass: "h-7 sm:h-10",
  },
  {
    name: "Hard Rock Hotel Madrid",
    src: "/logos/hard-rock.png",
    href: "https://hotel.hardrock.com/madrid/es/",
    heightClass: "h-9 sm:h-12",
  },
  {
    name: "Harrison 1933",
    src: "/logos/harrison.svg",
    href: "https://glhrestaurants.com/l/restaurantes/harrison/",
    heightClass: "h-8 sm:h-10",
  },
  {
    name: "Picalagartos",
    src: "/logos/picalagartos.svg",
    href: "https://picalagartos.azoteagrupo.com/",
    heightClass: "h-5 sm:h-7",
  },
  {
    name: "GLH",
    src: "/logos/glh.png",
    href: "https://glhrestaurants.com/",
    heightClass: "h-6 sm:h-8",
  },
];

export const SELECTED_COLLABORATIONS: string[] = [
  "Aarde",
  "Azotea del Círculo de Bellas Artes",
  "Hard Rock Hotel Madrid",
  "Harrison 1933",
  "Lovo Bar",
  "Nubel, Museo Reina Sofía",
  "Picalagartos",
];

export const SEED_DATES: EventDate[] = [
  {
    id: "evt-01",
    date: "2027.01.16",
    title: "ANMUAR Listening Session — Liminal Horizon",
    venue: "Nubel, Museo Reina Sofía",
    city: "Madrid",
    kind: "listening",
    ticketUrl: "https://ra.co",
  },
  {
    id: "evt-02",
    date: "2027.01.30",
    title: "ANMUAR All-Vinyl Residency (Rotary Set)",
    venue: "Lovo Bar",
    city: "Madrid",
    kind: "residency",
    ticketUrl: "https://ra.co",
  },
  {
    id: "evt-03",
    date: "2027.02.14",
    title: "ANMUAR × Guests — Deep Minimal Showcase",
    venue: "Azotea del Círculo de Bellas Artes",
    city: "Madrid",
    kind: "showcase",
    ticketUrl: "https://ra.co",
  },
  {
    id: "evt-04",
    date: "2027.03.06",
    title: "ANMUAR Label Night — European Edition",
    venue: "Lux / TBA Listening Room",
    city: "Lisbon",
    kind: "showcase",
    ticketUrl: "https://ra.co",
  },
];

export const SEED_SPACES: SpaceProject[] = [
  {
    id: "spc-01",
    slug: "nubel-museo-reina-sofia",
    code: "SPC-01",
    title: "Nubel, Museo Reina Sofía",
    venue: "Museo Nacional Centro de Arte Reina Sofía",
    location: "Madrid, ES",
    year: "Ongoing",
    typology: "Cultural Hospitality Sound Direction",
    accentColor: "magenta",
    summary:
      "Tailored musical curation and artistic direction bridging contemporary art architecture with warm, emotionally resonant electronic soundscapes from day to late evening.",
    curatorialNotes:
      "Sound evolves across three deliberate states—quiet morning acoustics, organic afternoon textures, and deep melodic evening sessions calibrated for architectural reverberation.",
    imageUrl: "/artworks/space-01.jpg",
    specs: {
      acousticSystem: "Multi-Zone Architectural Array",
      channels: "Discrete Spatial Zones",
      programCycle: "Day-to-Night Circadian",
      surfaceArea: "Museum Wing · Madrid",
    },
    moodAudio: {
      title: "Nubel Mood — Afternoon Resonance",
      duration: "02:45",
      durationSec: 165,
      url: "/audio/anm-052-a1.wav",
    },
  },
  {
    id: "spc-02",
    slug: "azotea-circulo-bellas-artes",
    code: "SPC-02",
    title: "Azotea del Círculo de Bellas Artes",
    venue: "Círculo de Bellas Artes",
    location: "Madrid, ES",
    year: "2025—2026",
    typology: "Open-Air Sonic Curation & Sunset Sessions",
    accentColor: "cobalt",
    summary:
      "Skyline sound curation and live DJ programming designed for Madrid’s iconic cultural rooftop—balancing open-air acoustic clarity with deep, restrained groove.",
    curatorialNotes:
      "Programmed around sunset transitions with zero sonic fatigue, pairing vinyl selectors and subtle melodic electronics against panoramic architectural sightlines.",
    imageUrl: "/artworks/space-04.jpg",
    specs: {
      acousticSystem: "Directional Open-Air Array",
      channels: "4.2 Controlled Dispersion",
      programCycle: "Dusk — Midnight Sessions",
      surfaceArea: "Rooftop Terrace · Madrid",
    },
    moodAudio: {
      title: "Azotea Mood — Dusk Horizon",
      duration: "03:10",
      durationSec: 190,
      url: "/audio/anm-051-a1.wav",
    },
  },
  {
    id: "spc-03",
    slug: "lovo-bar-listening-direction",
    code: "SPC-03",
    title: "Lovo Bar & Harrison 1933",
    venue: "Lovo Bar / Harrison 1933",
    location: "Madrid, ES",
    year: "Ongoing",
    typology: "Nocturnal Listening & Rotary Curation",
    accentColor: "ochre",
    summary:
      "Intimate nocturnal musical direction, vinyl-forward selector programming, and warm low-end acoustic tuning for cocktail and late-night listening rooms.",
    curatorialNotes:
      "Built around tactile headroom and conversational warmth—allowing deep minimal, dub, and balearic cuts to anchor the room without overwhelming dialogue.",
    imageUrl: "/artworks/space-03.jpg",
    specs: {
      acousticSystem: "Warm Reference Sound + Rotary",
      channels: "2.2 Balanced Room Array",
      programCycle: "20:00 — 03:00 Nocturnal",
      surfaceArea: "Intimate Listening Room",
    },
    moodAudio: {
      title: "Lovo Mood — Late Rotary Dub",
      duration: "03:02",
      durationSec: 182,
      url: "/audio/anm-050-a1.wav",
    },
  },
  {
    id: "spc-04",
    slug: "aarde-and-picalagartos",
    code: "SPC-04",
    title: "Aarde, Picalagartos & Hard Rock Hotel",
    venue: "Selected Hospitality Residences",
    location: "Madrid, ES",
    year: "2024—2026",
    typology: "Hospitality Identity & Sonic Programming",
    accentColor: "emerald",
    summary:
      "Bespoke musical identities and live curator lineups for flagship Madrid hospitality spaces—treating sound as an essential material alongside lighting and interior design.",
    curatorialNotes:
      "Includes seasonal catalogue curation, guest DJ booking, and acoustic coherence across dining rooms, terraces, and hotel lounges.",
    imageUrl: "/artworks/space-02.jpg",
    specs: {
      acousticSystem: "Bespoke Multi-Room Sound",
      channels: "Multi-Zone Synchronized",
      programCycle: "Full-Day Hospitality Arc",
      surfaceArea: "Flagship Madrid Venues",
    },
    moodAudio: {
      title: "Aarde Mood — Organic Evening Pulse",
      duration: "02:55",
      durationSec: 175,
      url: "/audio/anm-048-a1.wav",
    },
  },
];

export const SEED_STUDIO_PROJECTS: StudioProject[] = [
  {
    id: "std-01",
    slug: "atelier-norte-auditory-identity",
    code: "STD-01",
    title: "Atelier Norte Auditory System",
    client: "Atelier Norte Architecture",
    discipline: "Auditory Identity & Sound Design",
    year: "2026",
    accentColor: "cobalt",
    summary:
      "A restrained sonic grammar translating architectural materials—limestone, brushed steel, raw linen—into micro-tonal audio textures for films, digital platforms, and showroom spaces.",
    processNotes:
      "Recorded contact-microphone impulses directly inside Atelier Norte buildings, resynthesized through analog tape saturation and modular filters to establish a coherent non-intrusive sonic palette.",
    deliverables: [
      "Sonic Brand Guidelines",
      "6x Modular Ambience Stems",
      "Digital Micro-Interaction Tones",
      "Showroom Playback Architecture",
    ],
    imageUrl: "/artworks/studio-01.jpg",
    audioExcerpt: {
      title: "STD-01 Study — Limestone Resonance",
      duration: "02:45",
      durationSec: 165,
      url: "/audio/studio-excerpt-01.wav",
    },
  },
  {
    id: "std-02",
    slug: "silencio-de-sal-film-score",
    code: "STD-02",
    title: "Silencio de Sal (35mm Short)",
    client: "Cine Nómada Productions",
    discipline: "Original Score & Spatial Mix",
    year: "2026",
    accentColor: "crimson",
    summary:
      "Original electro-acoustic score and foley architecture for a 22-minute monochrome 35mm documentary filmed across Atlantic salt flats.",
    processNotes:
      "Scored live to picture using prepared piano, hydrophones, and sub-harmonic analog synthesizers. Mixed in 5.1 theatrical and binaural headphone masters.",
    deliverables: [
      "22-Min Original Score",
      "5.1 Theatrical & Binaural Mix",
      "Limited 7\" Soundtrack Edition",
    ],
    imageUrl: "/artworks/studio-02.jpg",
    audioExcerpt: {
      title: "STD-02 Study — Salt Flat Drone",
      duration: "03:12",
      durationSec: 192,
      url: "/audio/studio-excerpt-02.wav",
    },
  },
  {
    id: "std-03",
    slug: "bienal-arquitectura-soundscape",
    code: "STD-03",
    title: "Bienal Pavilion Sound Direction",
    client: "Iberian Architecture Biennale",
    discipline: "Curatorial Direction & Mastering",
    year: "2025",
    accentColor: "magenta",
    summary:
      "End-to-end sonic direction for five interconnected exhibition rooms, pairing commissioned minimal compositions with tactile narration pauses.",
    processNotes:
      "Every room was acoustically modeled before composition began, ensuring frequency bands complemented rather than masked neighboring galleries.",
    deliverables: [
      "5-Room Spatial Soundscape",
      "Artist Commissioning & Curation",
      "On-Site Calibration & Mastering",
    ],
    imageUrl: "/artworks/studio-03.jpg",
    audioExcerpt: {
      title: "STD-03 Study — Pavilion Room III",
      duration: "04:08",
      durationSec: 248,
      url: "/audio/anm-047-a1.wav",
    },
  },
  {
    id: "std-04",
    slug: "circadian-lobby-engine",
    code: "STD-04",
    title: "Circadian Hospitality Engine",
    client: "Estudio Viento Hotels",
    discipline: "Generative Audio & Curation",
    year: "2025",
    accentColor: "emerald",
    summary:
      "Adaptive music curation framework synchronized with solar elevation and room occupancy across three Mediterranean properties.",
    processNotes:
      "Built around a 400-track hand-cleared independent catalogue with smooth spectral transitions—never repetitive, never fatiguing.",
    deliverables: [
      "Circadian Music Architecture",
      "Quarterly Label-Curated Updates",
      "Hardware & Acoustic Specification",
    ],
    imageUrl: "/artworks/studio-04.jpg",
  },
];

export const SEED_CARE_GUIDES: CareGuide[] = [
  {
    id: "cre-01",
    slug: "vinyl-handling-and-cleaning",
    code: "CRE-01",
    category: "vinyl-care",
    categoryLabel: "VINYL CARE",
    title: "Archival Vinyl Handling & Groove Preservation",
    readingTime: "04 MIN",
    accentColor: "emerald",
    summary:
      "Every 180g ANMUAR pressing is cut for decades of dynamic clarity. Proper handling, carbon-fiber brushing, and ultrasonic cleaning prevent groove wear and static buildup.",
    principles: [
      "Touch only the outer rim and center label—skin oils bind microscopic dust inside grooves.",
      "Replace paper inner sleeves immediately with archival HDPE anti-static sleeves.",
      "Clean new pressings before their first play to remove trace mold-release compounds.",
    ],
    protocol: [
      {
        step: "01 / Pre-Play Brush",
        detail:
          "Place the record on a grounded platter, rotate at 33 RPM, and hold a carbon-fiber brush lightly across the grooves for two revolutions before sweeping radially outward.",
      },
      {
        step: "02 / Stylus Hygiene",
        detail:
          "Inspect the diamond tip weekly; brush strictly back-to-front along the cantilever axis. Never drag sideways.",
      },
      {
        step: "03 / Wet & Ultrasonic Wash",
        detail:
          "Use distilled water with a drop of non-ionic surfactant (zero alcohol on shellac/older pressings) and vacuum dry completely before re-sleeving.",
      },
    ],
    footnote: "Recommended tracking force varies by cartridge; verify alignment with a two-point protractor every 6 months.",
  },
  {
    id: "cre-02",
    slug: "climate-and-vertical-storage",
    code: "CRE-02",
    category: "conservation",
    categoryLabel: "CONSERVATION",
    title: "Climate Stability & Vertical Shelving Standards",
    readingTime: "03 MIN",
    accentColor: "ochre",
    summary:
      "PVC compounds deform irreversibly under heat and lateral pressure. Archival shelving protects both the flatness of the disc and the matte typography of the gatefold jacket.",
    principles: [
      "Store strictly vertical at 90°—never stack records horizontally or lean at sharp angles.",
      "Maintain ambient temperature between 18°C and 22°C with 40%–50% relative humidity.",
      "Keep jackets out of direct UV light to preserve monochrome paper stock and ink density.",
    ],
    protocol: [
      {
        step: "01 / Outer Polypropylene Sleeve",
        detail:
          "Store the disc inside its anti-static inner behind the outer jacket inside a clear archival outer sleeve to avoid ringwear and seam splits.",
      },
      {
        step: "02 / Partition Spacing",
        detail:
          "Divide shelving every 35–40 cm so records stand upright with gentle finger clearance—never compressed tightly.",
      },
      {
        step: "03 / Transit Packing",
        detail:
          "All ANMUAR orders ship with the record removed from the outer sleeve inside reinforced corner-protected mailers.",
      },
    ],
  },
  {
    id: "cre-03",
    slug: "conscious-listening-room",
    code: "CRE-03",
    category: "conscious-listening",
    categoryLabel: "CONSCIOUS LISTENING",
    title: "Conscious Listening & Acoustic Presence",
    readingTime: "05 MIN",
    accentColor: "cobalt",
    summary:
      "Deep listening is an act of attention. Calibrating speaker geometry, lowering background glare, and dedicating uninterrupted side-A-to-side-B time transforms how electronic music is felt.",
    principles: [
      "Equilateral triangle: position loudspeakers and listening chair equidistant, toeing drivers slightly inward.",
      "Decouple the turntable from floor vibrations using heavy slate, isolation feet, or wall-mounted shelves.",
      "Listen at moderate SPL (72–78 dB): lower distortion reveals micro-dynamics and protects hearing longevity.",
    ],
    protocol: [
      {
        step: "01 / Room First",
        detail:
          "Pull speakers at least 40 cm away from rear boundaries to prevent muddy 80–120 Hz bass resonance.",
      },
      {
        step: "02 / Full-Side Ritual",
        detail:
          "Silence notifications and listen across an entire 18-minute vinyl side to experience the narrative arc as mastered.",
      },
      {
        step: "03 / Auditory Rest",
        detail:
          "Follow long club or studio sessions with acoustic silence; ear fatigue dulls high-frequency perception.",
      },
    ],
  },
  {
    id: "cre-04",
    slug: "anmuar-care-animal-stewardship",
    code: "CRE-04",
    category: "anmuar-care",
    categoryLabel: "ANMUAR CARE",
    title: "Animals, Music & Art — Ongoing Sanctuary Commitment",
    readingTime: "03 MIN",
    accentColor: "magenta",
    summary:
      "ANMUAR takes its name from Animals, Music, and Art. Care extends beyond vinyl preservation into tangible, long-term solidarity with independent animal sanctuaries and rescue collectives.",
    principles: [
      "Dedicated benefit pressings (such as ANM-048 Fauna & Resonance) direct proceeds to vetted rescue sanctuaries.",
      "Zero animal-derived glues or leathers in our packaging, slipmats, and physical editions.",
      "Acoustic restraint during outdoor gatherings to safeguard local wildlife corridors.",
    ],
    protocol: [
      {
        step: "01 / Direct Allocation",
        detail:
          "15% of net proceeds from marked Limited & Benefit editions fund veterinary care, food, and shelter infrastructure.",
      },
      {
        step: "02 / Transparent Archive",
        detail:
          "Annual care reports are published directly to subscribers and partner sanctuaries with full allocation receipts.",
      },
      {
        step: "03 / Collaborative Editions",
        detail:
          "Artists, venues, and listeners can propose joint benefit releases or listening sessions via #contact.",
      },
    ],
    footnote: "For sanctuary partnerships or benefit release proposals, select 'Care & Initiatives' in the #contact desk.",
  },
];
