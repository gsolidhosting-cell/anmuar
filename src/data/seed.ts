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
  tagline: "ANMUAR — Electronic Music, Art & Cultural Experiences",
  manifesto:
    "ANMUAR is a creative platform exploring music, art, and cultural experiences, rooted in a deep connection between sound, creativity, and a conscious sensitivity toward animals.",
  maintenanceMode: false,
  enableDirectStore: false,
  showRecordFilters: false,
  showUpcomingDates: false,
  showStudioProjects: false,
  showCareGuides: false,
  homeIntroEn:
    "ANMUAR is a creative platform exploring electronic music, visual art, and cultural experiences. Born from the connection between Animals, Music, and Art, the project brings together an independent record label, tailored musical curation for spaces, creative production, and a conscious sensitivity toward animal welfare.",
  homeIntroEs:
    "ANMUAR es una plataforma creativa que explora la música electrónica, el arte visual y las experiencias culturales. Nacido de la conexión entre Animales, Música y Arte, el proyecto reúne un sello discográfico independiente, curaduría musical a medida para espacios, creación sonora y una sensibilidad consciente hacia el bienestar animal.",
  spaceIntroEn:
    "Musical curation and artistic direction for hotels, restaurants, cocktail bars, rooftops, and cultural venues. We design tailored sonic identities and atmospheres that evolve naturally throughout the day.",
  spaceIntroEs:
    "Curaduría musical y dirección artística para hoteles, restaurantes, coctelerías, rooftops y espacios culturales. Diseñamos identidades sonoras y atmósferas a medida que evolucionan de forma natural a lo largo del día.",
  studioBodyEn:
    "ANMUAR Studio is a curated creative space where sound, image, and context converge. Exploring the dialogue between electronic music, production, and visual language, it focuses on atmosphere, texture, and narrative alongside artists who share a quiet and intentional sensibility.",
  studioBodyEs:
    "ANMUAR Studio es un espacio creativo donde convergen el sonido, la imagen y el contexto. Explorando el diálogo entre la música electrónica, la producción y el lenguaje visual, se centra en la atmósfera, la textura y la narrativa junto a artistas que comparten una sensibilidad serena e intencional.",
  careBodyEn:
    "Animals are at the very origin of ANMUAR’s name and philosophy. CARE reflects our conscious sensitivity and respect toward animals—a lasting commitment to support animal welfare through future creative initiatives, collaborations, and meaningful action.",
  careBodyEs:
    "Los animales están en el origen mismo del nombre y la filosofía de ANMUAR. CARE refleja nuestra sensibilidad consciente y respeto hacia los animales: un compromiso duradero orientado a contribuir al bienestar animal a través de futuras iniciativas creativas, colaboraciones y acciones con impacto real.",
  heroHeadlineEn: "ANMUAR",
  heroHeadlineEs: "ANMUAR",
  heroSublineEn: "",
  heroSublineEs: "",
  heroVideoUrl: "/video/hero-banner.mp4",
  heroPosterUrl: "/artworks/hero-banner.jpg",
  soundcloudProfileUrl: "https://soundcloud.com/anmuar-records",
  instagramUrl: "https://instagram.com/anmuar",
  bandcampUrl: "https://anmuar.bandcamp.com",
  beatportUrl: "https://www.beatport.com",
  discogsUrl: "https://discogs.com",
  residentAdvisorUrl: "https://ra.co",
  contactEmail: "info@anmuar.com",
  demosEmail: "demos@anmuar.com",
  bookingEmail: "info@anmuar.com",
  pressEmail: "info@anmuar.com",
  location: "Madrid, Spain",
};

export const SEED_RECORDS: VinylRecord[] = [
  {
    id: "anmuar001",
    slug: "anmuar001-nebu-mitte-winter",
    catalogNumber: "ANMUAR001",
    sku: "ANMUAR001",
    purchaseMode: "external_digital",
    title: "Winter",
    artist: "Nebu Mitte",
    format: "digital",
    formatLabel: "Digital",
    formatLabelEs: "Digital",
    releaseDate: "2025-11-14",
    year: 2025,
    coverUrl: "/artworks/anmuar3.jpg",
    accentColor: "cobalt",
    description:
      "The inaugural chapter of ANMUAR Records. Nebu Mitte crafts a restrained, deeply atmospheric journey balancing warm analog textures, patient grooves, and quiet emotional depth between intimate listening and late-night floors.",
    descriptionEs:
      "El capítulo inaugural de ANMUAR Records. Nebu Mitte construye un viaje contenido y profundamente atmosférico que equilibra texturas analógicas cálidas, ritmos pacientes y una emoción serena entre la escucha íntima y la pista nocturna.",
    pressingDetails: "",
    smartLinkUrl: "https://go.protonradio.com/r/rlqNX_Kdy5bWc",
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    bandcampUrl: "https://anmuar.bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    spotifyUrl: "https://open.spotify.com",
    featured: true,
    order: 1,
    tracklist: [
      {
        id: "anmuar001-1",
        position: "1",
        title: "Winter (Original Mix)",
        duration: "07:18",
        durationSec: 438,
        previewUrl: "/audio/anm-052-a1.wav",
      },
      {
        id: "anmuar001-2",
        position: "2",
        title: "Quiet Meridian",
        duration: "06:44",
        durationSec: 404,
        previewUrl: "/audio/anm-051-a1.wav",
      },
      {
        id: "anmuar001-3",
        position: "3",
        title: "Winter (Dub Version)",
        duration: "08:05",
        durationSec: 485,
        previewUrl: "/audio/anm-050-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000052",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anmuar002",
    slug: "anmuar002-solar-drift",
    catalogNumber: "ANMUAR002",
    sku: "ANMUAR002",
    purchaseMode: "external_digital",
    title: "Solar Drift",
    artist: "Marta Vega",
    format: "digital",
    formatLabel: "Digital",
    formatLabelEs: "Digital",
    releaseDate: "2026-01-24",
    year: 2026,
    coverUrl: "/artworks/anmuar2.jpg",
    accentColor: "ochre",
    description:
      "A study in warm modular synthesis and subtle polyrhythmic movement. Paired with circular visual artwork reflecting light, stillness, and organic resonance.",
    descriptionEs:
      "Un estudio de síntesis modular cálida y movimiento polirrítmico sutil. Acompañado por una obra visual circular que dialoga con la luz, la quietud y la resonancia orgánica.",
    pressingDetails: "",
    smartLinkUrl: "https://go.protonradio.com/r/rlqNX_Kdy5bWc",
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    bandcampUrl: "https://anmuar.bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    spotifyUrl: "https://open.spotify.com",
    order: 2,
    tracklist: [
      {
        id: "anmuar002-1",
        position: "1",
        title: "Solar Drift",
        duration: "06:32",
        durationSec: 392,
        previewUrl: "/audio/anm-051-a1.wav",
      },
      {
        id: "anmuar002-2",
        position: "2",
        title: "Ochre Resonance",
        duration: "07:12",
        durationSec: 432,
        previewUrl: "/audio/anm-048-a1.wav",
      },
      {
        id: "anmuar002-3",
        position: "3",
        title: "Still Room",
        duration: "05:49",
        durationSec: 349,
        previewUrl: "/audio/anm-047-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000051",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anmuar003",
    slug: "anmuar003-fauna-resonance",
    catalogNumber: "ANMUAR003",
    sku: "ANMUAR003",
    purchaseMode: "external_digital",
    title: "Fauna & Resonance",
    artist: "Various Artists",
    format: "digital",
    formatLabel: "Digital",
    formatLabelEs: "Digital",
    releaseDate: "2026-04-12",
    year: 2026,
    coverUrl: "/artworks/anmuar1.jpg",
    accentColor: "emerald",
    description:
      "A collective dialogue between field recordings, organic percussion, and deep electronic textures—bringing together artists who share ANMUAR’s quiet narrative approach.",
    descriptionEs:
      "Un diálogo colectivo entre grabaciones de campo, percusión orgánica y texturas electrónicas profundas, reuniendo a artistas afines a la narrativa serena de ANMUAR.",
    pressingDetails: "",
    smartLinkUrl: "https://go.protonradio.com/r/rlqNX_Kdy5bWc",
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    bandcampUrl: "https://anmuar.bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    spotifyUrl: "https://open.spotify.com",
    order: 3,
    tracklist: [
      {
        id: "anmuar003-1",
        position: "1",
        title: "Nora Dal — Dusk Corridor",
        duration: "06:41",
        durationSec: 401,
        previewUrl: "/audio/anm-048-a1.wav",
      },
      {
        id: "anmuar003-2",
        position: "2",
        title: "Lumen — Soft Canopy",
        duration: "07:03",
        durationSec: 423,
        previewUrl: "/audio/anm-052-a1.wav",
      },
      {
        id: "anmuar003-3",
        position: "3",
        title: "Sora — Still Water",
        duration: "06:15",
        durationSec: 375,
        previewUrl: "/audio/anm-047-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000048",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anmuar004",
    slug: "anmuar004-nocturne-architecture",
    catalogNumber: "ANMUAR004",
    sku: "ANMUAR004",
    purchaseMode: "external_digital",
    title: "Nocturne Architecture",
    artist: "Dario K.",
    format: "digital",
    formatLabel: "Digital",
    formatLabelEs: "Digital",
    releaseDate: "2026-07-08",
    year: 2026,
    coverUrl: "/artworks/anm-050.jpg",
    accentColor: "magenta",
    description:
      "Precise nocturnal architecture shaped with warm spring delays, spacious drums, and subtle melodic tension built for long-form listening and intimate rooms.",
    descriptionEs:
      "Arquitectura nocturna precisa moldeada con delays cálidos, percusión espaciosa y tensión melódica sutil pensada para la escucha prolongada y salas íntimas.",
    pressingDetails: "",
    smartLinkUrl: "https://go.protonradio.com/r/rlqNX_Kdy5bWc",
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    bandcampUrl: "https://anmuar.bandcamp.com",
    beatportUrl: "https://www.beatport.com",
    spotifyUrl: "https://open.spotify.com",
    order: 4,
    tracklist: [
      {
        id: "anmuar004-1",
        position: "1",
        title: "Nocturne Architecture",
        duration: "06:58",
        durationSec: 418,
        previewUrl: "/audio/anm-050-a1.wav",
      },
      {
        id: "anmuar004-2",
        position: "2",
        title: "Concrete Halo",
        duration: "06:14",
        durationSec: 374,
        previewUrl: "/audio/anm-049-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000050",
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
    id: "sc-anmuar-01",
    title: "ANMUAR Podcast 014 — Live from Madrid",
    artist: "ANMUAR",
    series: "ANMUAR PODCAST",
    kind: "podcast",
    permalink_url: "https://soundcloud.com/anmuar-records",
    duration_ms: 3684000,
    artwork_url: "/artworks/anmuar3.jpg",
    waveform_url: "",
    waveform_bars: makeWaveform(1.3, 64),
    created_at: "2026-10-18T18:00:00Z",
    fallbackAudioUrl: "/audio/anm-052-a1.wav",
    location: "Madrid",
  },
];

export const PARTNER_LOGOS: PartnerLogoItem[] = [
  {
    id: "logo-nubel",
    name: "Nubel, Museo Reina Sofía",
    src: "/logos/nubel.svg",
    href: "https://nubel.es/",
    heightClass: "h-4 sm:h-5",
  },
  {
    id: "logo-azotea",
    name: "Azotea del Círculo de Bellas Artes",
    src: "/logos/azotea.svg",
    href: "https://azoteadelcirculo.azoteagrupo.com/",
    heightClass: "h-7 sm:h-9",
  },
  {
    id: "logo-lovo",
    name: "Lovo Bar",
    src: "/logos/lovo-bar.png",
    href: "https://lovobar.com/",
    heightClass: "h-7 sm:h-9",
  },
  {
    id: "logo-aarde",
    name: "Aarde",
    src: "/logos/aarde.png",
    href: "https://aarde.es/",
    heightClass: "h-6 sm:h-8",
  },
  {
    id: "logo-hardrock",
    name: "Hard Rock Hotel Madrid",
    src: "/logos/hard-rock.png",
    href: "https://hotel.hardrock.com/madrid/es/",
    heightClass: "h-7 sm:h-9",
  },
  {
    id: "logo-harrison",
    name: "Harrison 1933",
    src: "/logos/harrison.svg",
    href: "https://glhrestaurants.com/l/restaurantes/harrison/",
    heightClass: "h-5 sm:h-6",
  },
  {
    id: "logo-picalagartos",
    name: "Picalagartos",
    src: "/logos/picalagartos.svg",
    href: "https://picalagartos.azoteagrupo.com/",
    heightClass: "h-5 sm:h-6",
  },
  {
    id: "logo-glh",
    name: "GLH",
    src: "/logos/glh.png",
    href: "https://glhrestaurants.com/",
    heightClass: "h-5 sm:h-6",
  },
];

export const SEED_DATES: EventDate[] = [
  {
    id: "ev-01",
    date: "2026 · 12 · 05",
    title: "ANMUAR Listening Session",
    venue: "Nubel, Museo Reina Sofía",
    city: "Madrid",
    kind: "listening",
    ticketUrl: "https://ra.co",
  },
];

export const SEED_SPACES: SpaceProject[] = [
  {
    id: "spc-nubel",
    slug: "nubel-museo-reina-sofia",
    code: "SPC-01",
    title: "Nubel, Museo Reina Sofía",
    titleEs: "Nubel, Museo Reina Sofía",
    venue: "Nubel, Museo Reina Sofía",
    location: "Madrid, Spain",
    locationEs: "Madrid, España",
    year: "2025",
    typology: "Cultural Restaurant & Lounge",
    accentColor: "cobalt",
    summary:
      "Located inside Jean Nouvel’s architectural extension of the Museo Reina Sofía, Nubel bridges contemporary gastronomy, art, and cultural gathering.",
    summaryEs:
      "Ubicado en la ampliación arquitectónica de Jean Nouvel del Museo Reina Sofía, Nubel une gastronomía contemporánea, arte y vida cultural.",
    curatorialNotes:
      "A bespoke day-to-night musical selection moving gently from quiet morning ambience and warm organic textures to deep electronic sessions after dusk.",
    curatorialNotesEs:
      "Selección musical a medida del día a la noche, evolucionando desde ambientes matinales serenos y texturas orgánicas cálidas hasta sesiones electrónicas profundas al caer la tarde.",
    imageUrl: "/artworks/space-01.jpg",
    spotifyPlaylistUrl:
      "https://open.spotify.com/playlist/37i9dQZF1DX4dyzvuaRJ0n",
    specs: {
      acousticSystem: "",
      channels: "",
      programCycle: "",
      surfaceArea: "",
    },
  },
  {
    id: "spc-azotea",
    slug: "azotea-del-circulo",
    code: "SPC-02",
    title: "Azotea del Círculo",
    titleEs: "Azotea del Círculo",
    venue: "Azotea del Círculo de Bellas Artes",
    location: "Madrid, Spain",
    locationEs: "Madrid, España",
    year: "2025",
    typology: "Cultural Rooftop",
    accentColor: "ochre",
    summary:
      "One of Madrid’s most iconic cultural rooftops, offering panoramic views over the city skyline atop the historic Círculo de Bellas Artes.",
    summaryEs:
      "Una de las azoteas culturales más icónicas de Madrid, con vistas panorámicas sobre la ciudad desde lo alto del Círculo de Bellas Artes.",
    curatorialNotes:
      "Open-air musical direction designed around the golden-hour transition, blending refined downtempo, balearic warmth, and unhurried melodic grooves.",
    curatorialNotesEs:
      "Dirección musical al aire libre pensada alrededor de la transición del atardecer, combinando downtempo cuidado, calidez balearic y ritmos melódicos sin prisa.",
    imageUrl: "/artworks/space-02.jpg",
    spotifyPlaylistUrl:
      "https://open.spotify.com/playlist/37i9dQZF1DX889U0CL85jj",
    specs: {
      acousticSystem: "",
      channels: "",
      programCycle: "",
      surfaceArea: "",
    },
  },
  {
    id: "spc-lovo",
    slug: "lovo-bar",
    code: "SPC-03",
    title: "Lovo Bar",
    titleEs: "Lovo Bar",
    venue: "Lovo Bar",
    location: "Madrid, Spain",
    locationEs: "Madrid, España",
    year: "2025",
    typology: "Cocktail Bar & Listening Room",
    accentColor: "magenta",
    summary:
      "An intimate cocktail bar in central Madrid inspired by timeless nocturnal elegance, craft mixology, and unhurried conversation.",
    summaryEs:
      "Coctelería íntima en el centro de Madrid inspirada en la elegancia nocturna atemporal, la mixología de autor y la conversación pausada.",
    curatorialNotes:
      "A warm, low-lit sonic curation built around deep minimal, subtle dub, jazz-inflected electronics, and intimate nocturnal selections.",
    curatorialNotesEs:
      "Curaduría sonora cálida e íntima construida sobre deep minimal, dub sutil, electrónica con matices jazz y selecciones nocturnas envolventes.",
    imageUrl: "/artworks/space-03.jpg",
    spotifyPlaylistUrl:
      "https://open.spotify.com/playlist/37i9dQZF1DX6VdMW310YC7",
    specs: {
      acousticSystem: "",
      channels: "",
      programCycle: "",
      surfaceArea: "",
    },
  },
  {
    id: "spc-harrison",
    slug: "harrison-1933",
    code: "SPC-04",
    title: "Harrison 1933",
    titleEs: "Harrison 1933",
    venue: "Harrison 1933",
    location: "Madrid, Spain",
    locationEs: "Madrid, España",
    year: "2025",
    typology: "Cocktail Bar",
    accentColor: "emerald",
    summary:
      "A refined cocktail sanctuary where classic hospitality meets contemporary design in a calm, atmospheric setting.",
    summaryEs:
      "Coctelería refinada donde la hospitalidad clásica se encuentra con el diseño contemporáneo en una atmósfera serena.",
    curatorialNotes:
      "Tailored evening soundscapes uniting organic grooves, soul-inflected electronica, and restrained midnight rhythms that complement conversation.",
    curatorialNotesEs:
      "Paisajes sonoros nocturnos a medida que unen grooves orgánicos, electrónica cálida y ritmos contenidos de medianoche pensados para acompañar la conversación.",
    imageUrl: "/artworks/space-04.jpg",
    specs: {
      acousticSystem: "",
      channels: "",
      programCycle: "",
      surfaceArea: "",
    },
  },
  {
    id: "spc-aarde",
    slug: "aarde",
    code: "SPC-05",
    title: "Aarde",
    titleEs: "Aarde",
    venue: "Aarde",
    location: "Madrid, Spain",
    locationEs: "Madrid, España",
    year: "2025",
    typology: "Restaurant & Lounge",
    accentColor: "ochre",
    summary:
      "An organic dining destination overlooking Plaza de la Independencia, inspired by earth, origin, and natural textures.",
    summaryEs:
      "Restaurante de inspiración orgánica frente a la Puerta de Alcalá, concebido alrededor de la tierra, el origen y las texturas naturales.",
    curatorialNotes:
      "Warm, earthy musical curation combining acoustic percussion, afro-organic rhythms, and subtle deep electronics from midday into late evening.",
    curatorialNotesEs:
      "Curaduría musical cálida y orgánica que combina percusión acústica, ritmos afro-orgánicos y electrónica profunda sutil desde el mediodía hasta la noche.",
    imageUrl: "/artworks/space-01.jpg",
    specs: {
      acousticSystem: "",
      channels: "",
      programCycle: "",
      surfaceArea: "",
    },
  },
  {
    id: "spc-picalagartos",
    slug: "picalagartos",
    code: "SPC-06",
    title: "Picalagartos",
    titleEs: "Picalagartos",
    venue: "Picalagartos Sky Bar",
    location: "Madrid, Spain",
    locationEs: "Madrid, España",
    year: "2025",
    typology: "Sky Bar & Restaurant",
    accentColor: "cobalt",
    summary:
      "A 360-degree sky bar and restaurant overlooking Gran Vía, uniting contemporary Madrid hospitality with panoramic city views.",
    summaryEs:
      "Sky bar y restaurante con vistas de 360 grados sobre la Gran Vía, uniendo la hospitalidad contemporánea madrileña con panorámicas únicas.",
    curatorialNotes:
      "Elevated sunset-to-night programming crafted to match the changing light of the city—flowing from sunlit downtempo to understated nocturnal grooves.",
    curatorialNotesEs:
      "Programación del atardecer a la noche diseñada para acompañar el cambio de luz sobre la ciudad, desde downtempo luminoso hasta grooves nocturnos contenidos.",
    imageUrl: "/artworks/space-02.jpg",
    specs: {
      acousticSystem: "",
      channels: "",
      programCycle: "",
      surfaceArea: "",
    },
  },
  {
    id: "spc-hardrock",
    slug: "hard-rock-hotel-madrid",
    code: "SPC-07",
    title: "Hard Rock Hotel Madrid",
    titleEs: "Hard Rock Hotel Madrid",
    venue: "Hard Rock Hotel Madrid",
    location: "Madrid, Spain",
    locationEs: "Madrid, España",
    year: "2025",
    typology: "Hotel & Cultural Spaces",
    accentColor: "magenta",
    summary:
      "A contemporary lifestyle hotel in Atocha’s Golden Triangle of Art, bringing together hospitality, rooftop culture, and live sound.",
    summaryEs:
      "Hotel contemporáneo en el Triángulo del Arte de Atocha que une hospitalidad, terraza cultural y programación musical.",
    curatorialNotes:
      "Curated music identity and guest selector programming across common areas and rooftop gatherings, balancing energy with refined atmosphere.",
    curatorialNotesEs:
      "Identidad musical curada y programación de selectores invitados en zonas comunes y terraza, equilibrando energía con una atmósfera cuidada.",
    imageUrl: "/artworks/space-03.jpg",
    specs: {
      acousticSystem: "",
      channels: "",
      programCycle: "",
      surfaceArea: "",
    },
  },
];

export const SEED_STUDIO_PROJECTS: StudioProject[] = [];

export const SEED_CARE_GUIDES: CareGuide[] = [];
