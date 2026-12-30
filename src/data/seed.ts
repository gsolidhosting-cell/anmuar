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
  showStudioSection: false,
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
  bandcampUrl: "https://anmuar-records.bandcamp.com",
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
    id: "anmuar005",
    slug: "anmuar005-estray-danieldg-beyond-the-frequency",
    catalogNumber: "ANMUAR005",
    sku: "ANMUAR005",
    purchaseMode: "external_digital",
    title: "Beyond The Frequency",
    artist: "Estray & DanielDG",
    format: "digital",
    formatLabel: "EP",
    formatLabelEs: "EP",
    visualArtist: "Janne Ratia",
    releaseDate: "18.12.2026",
    year: 2026,
    coverUrl: "/artworks/anmuar1.jpg",
    accentColor: "magenta",
    description: [
      "anmuar records welcomes Serbian DJ and producer Estray with Beyond The Frequency, a three-track EP exploring different dimensions of underground electronic music.",
      "A free spirit and musical nomad for over two decades, Estray has developed a distinctive sound shaped by diverse cultural influences. Drawing inspiration from African tribal rhythms, Latin grooves and Jamaican dub, his productions bring together organic percussion, deep basslines and hypnotic textures, always maintaining a strong connection to the dancefloor.",
      "Beyond The Frequency reflects this musical identity through three distinct yet connected explorations. Opening with Thug Life, a collaboration with DanielDG, the EP introduces raw, groove-driven energy and a playful underground attitude. Timelapse moves into deeper territory, unfolding through evolving rhythms and hypnotic sonic textures, while Spirit Molecule completes the journey with psychedelic atmospheres and immersive soundscapes.",
      "Three tracks, three sonic perspectives, united by a shared underground spirit.",
      "The artwork for this release comes from Finnish visual artist Janne Ratia, whose distinctive paintings combine expressive characters, humour and a touch of tragicomedy. His work explores the complexities of everyday life while leaving room for hope and human connection. Ratia's creative process is equally spontaneous and personal, with new works often taking shape in the exhibition space itself.",
    ].join("\n\n"),
    descriptionEs: [
      "anmuar records da la bienvenida al DJ y productor serbio Estray con Beyond The Frequency, un EP de tres temas que explora distintas dimensiones de la música electrónica underground.",
      "Espíritu libre y nómada musical durante más de dos décadas, Estray ha desarrollado un sonido propio moldeado por diversas influencias culturales. Inspirado en ritmos tribales africanos, grooves latinos y dub jamaicano, sus producciones unen percusión orgánica, líneas de bajo profundas y texturas hipnóticas, manteniendo siempre una conexión firme con la pista de baile.",
      "Beyond The Frequency refleja esta identidad musical a través de tres exploraciones distintas pero conectadas. Abriendo con Thug Life, en colaboración con DanielDG, el EP presenta una energía cruda impulsada por el groove y una actitud underground juguetona. Timelapse avanza hacia un terreno más profundo mediante ritmos evolutivos y texturas hipnóticas, mientras que Spirit Molecule completa el viaje con atmósferas psicodélicas y paisajes sonoros inmersivos.",
      "Tres temas, tres perspectivas sonoras unidas por un mismo espíritu underground.",
      "La obra visual de este lanzamiento pertenece al artista finlandés Janne Ratia, cuyas pinturas combinan personajes expresivos, humor y un matiz de tragicomedia. Su trabajo explora las complejidades de la vida cotidiana dejando espacio para la esperanza y la conexión humana, con un proceso creativo espontáneo y personal donde muchas obras cobran forma en el propio espacio expositivo.",
    ].join("\n\n"),
    pressingDetails: "",
    beatportUrl:
      "https://www.beatport.com/es/release/beyond-the-frequency/7761237",
    bandcampUrl:
      "https://anmuar-records.bandcamp.com/album/beyond-the-frequency",
    spotifyUrl: "https://open.spotify.com/album/3mL5Fzjd5xJQBbpWqJhe5y",
    featured: true,
    order: 1,
    tracklist: [
      {
        id: "anmuar005-1",
        position: "1",
        title: "Estray & DanielDG — Thug Life",
        duration: "06:42",
        durationSec: 402,
        previewUrl: "/audio/anm-052-a1.wav",
      },
      {
        id: "anmuar005-2",
        position: "2",
        title: "Estray — Timelapse",
        duration: "07:14",
        durationSec: 434,
        previewUrl: "/audio/anm-051-a1.wav",
      },
      {
        id: "anmuar005-3",
        position: "3",
        title: "Estray — Spirit Molecule",
        duration: "07:38",
        durationSec: 458,
        previewUrl: "/audio/anm-050-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000005",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anmuar004",
    slug: "anmuar004-guidomik-latitud-27",
    catalogNumber: "ANMUAR004",
    sku: "ANMUAR004",
    purchaseMode: "external_digital",
    title: "Latitud 27",
    artist: "Guidomik",
    format: "digital",
    formatLabel: "EP",
    formatLabelEs: "EP",
    visualArtist: "David Partida Montoya",
    releaseDate: "11.12.2026",
    year: 2026,
    coverUrl: "/artworks/anmuar2.jpg",
    accentColor: "crimson",
    description: [
      "ANMUAR004 continues the anmuar records catalogue with Latitud 27 EP, a three-track release by Argentine DJ and producer Guidomik, based in Madrid.",
      "Rooted in underground house, Guidomik's sound is driven by groove, energy and a deep connection to the dancefloor. With Latitud 27, he explores the space between house, acid and minimal, creating a hypnotic journey through deep basslines, evolving sequences and subtle tension.",
      "Resistencia and Norte Magnético shape the EP's identity, while fellow Argentine producer Lauti Mina, founder of Urban Garden Recordings, brings a fresh perspective with his reinterpretation of Norte Magnético.",
      "Three tracks, different directions, one shared frequency.",
      "The artwork for Latitud 27 has been created by Spanish visual artist David Partida Montoya, whose work explores abstraction through expressive forms, intuitive colours and emotional compositions. His artistic vision reflects a dialogue between painting and music, bringing a distinctive visual dimension to the release.",
    ].join("\n\n"),
    descriptionEs: [
      "ANMUAR004 continúa el catálogo de anmuar records con Latitud 27 EP, un lanzamiento de tres temas del DJ y productor argentino Guidomik, afincado en Madrid.",
      "Enraizado en el house underground, el sonido de Guidomik se mueve por el groove, la energía y una profunda conexión con la pista. Con Latitud 27 explora el espacio entre el house, el acid y el minimal, creando un viaje hipnótico a través de bajos profundos, secuencias en evolución y tensión sutil.",
      "Resistencia y Norte Magnético definen la identidad del EP, mientras que el también productor argentino Lauti Mina, fundador de Urban Garden Recordings, aporta una nueva perspectiva con su reinterpretación de Norte Magnético.",
      "Tres temas, distintas direcciones, una misma frecuencia.",
      "La obra visual de Latitud 27 ha sido creada por el artista visual español David Partida Montoya, cuyo trabajo explora la abstracción mediante formas expresivas, colores intuitivos y composiciones emocionales. Su visión artística refleja un diálogo entre pintura y música que aporta una dimensión visual única al lanzamiento.",
    ].join("\n\n"),
    pressingDetails: "",
    beatportUrl: "https://www.beatport.com/es/release/latitud-27/7726870",
    bandcampUrl: "https://anmuar-records.bandcamp.com/album/latitud-27",
    spotifyUrl: "https://open.spotify.com/album/648WmA0HE8kI03v4YPW2TL",
    order: 2,
    tracklist: [
      {
        id: "anmuar004-1",
        position: "1",
        title: "Guidomik — Norte Magnético",
        duration: "06:28",
        durationSec: 388,
        previewUrl: "/audio/anm-050-a1.wav",
      },
      {
        id: "anmuar004-2",
        position: "2",
        title: "Guidomik — Norte Magnético (Lauti Mina Remix)",
        duration: "06:54",
        durationSec: 414,
        previewUrl: "/audio/anm-049-a1.wav",
      },
      {
        id: "anmuar004-3",
        position: "3",
        title: "Guidomik — Resistencia",
        duration: "06:15",
        durationSec: 375,
        previewUrl: "/audio/anm-048-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000004",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anmuar003",
    slug: "anmuar003-dazzle-drums-keep-the-faith",
    catalogNumber: "ANMUAR003",
    sku: "ANMUAR003",
    purchaseMode: "external_digital",
    title: "Keep the Faith",
    artist: "Dazzle Drums",
    format: "digital",
    formatLabel: "EP",
    formatLabelEs: "EP",
    releaseDate: "27.11.2026",
    year: 2026,
    coverUrl: "/artworks/anmuar003.jpg",
    accentColor: "emerald",
    description: [
      "ANMUAR003 continues the anmuar records catalogue with Keep the Faith EP, a three-track release by Japanese DJ and producer duo Dazzle Drums.",
      "Made up of Nagi and Kei, Dazzle Drums have been part of Tokyo’s club scene since the 1990s. Their approach to DJing brings together dance and house classics with contemporary selections, connecting the music’s history with the energy of the present.",
      "With Keep the Faith EP, Dazzle Drums bring that journey to anmuar records, a connection between places, generations and the enduring spirit of the dancefloor.",
    ].join("\n\n"),
    descriptionEs: [
      "ANMUAR003 continúa el catálogo de anmuar records con Keep the Faith EP, un lanzamiento de tres temas del dúo japonés de DJs y productores Dazzle Drums.",
      "Formado por Nagi y Kei, Dazzle Drums forma parte de la escena de clubes de Tokio desde los años noventa. Su enfoque del DJing une clásicos del dance y del house con selecciones contemporáneas, conectando la historia de la música con la energía del presente.",
      "Con Keep the Faith EP, Dazzle Drums traen ese recorrido a anmuar records: una conexión entre lugares, generaciones y el espíritu perdurable de la pista de baile.",
    ].join("\n\n"),
    pressingDetails: "",
    beatportUrl: "https://www.beatport.com/es/release/keep-the-faith/7684022",
    bandcampUrl: "https://anmuar-records.bandcamp.com/album/keep-the-faith",
    spotifyUrl: "https://open.spotify.com/album/0iL1o1sEHtL1T2Nk3IgZyx",
    order: 3,
    tracklist: [
      {
        id: "anmuar003-1",
        position: "1",
        title: "Dazzle Drums — Keep the Faith",
        duration: "06:48",
        durationSec: 408,
        previewUrl: "/audio/anm-048-a1.wav",
      },
      {
        id: "anmuar003-2",
        position: "2",
        title: "Dazzle Drums — Receptive",
        duration: "06:22",
        durationSec: 382,
        previewUrl: "/audio/anm-052-a1.wav",
      },
      {
        id: "anmuar003-3",
        position: "3",
        title: "Dazzle Drums — Wanderer",
        duration: "07:04",
        durationSec: 424,
        previewUrl: "/audio/anm-047-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000003",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anmuar002",
    slug: "anmuar002-zone-hygge",
    catalogNumber: "ANMUAR002",
    sku: "ANMUAR002",
    purchaseMode: "external_digital",
    title: "Hygge",
    artist: "ZONE+",
    format: "digital",
    formatLabel: "Single",
    formatLabelEs: "Single",
    visualArtist: "Rebeca Khamlichi",
    releaseDate: "06.11.2026",
    year: 2026,
    coverUrl: "/artworks/anmuar3.jpg",
    accentColor: "cobalt",
    description: [
      "ANMUAR002 continues the anmuar records catalogue with Hygge, a release by ZONE+.",
      "A deep house groove that wraps you in warmth. Soft, rolling bass and a patient, hypnotic pulse. Every layer placed to make you sway rather than rush. It feels like a quiet story told in the space between.",
      "Hygge is a Danish idea of coziness and contentment in simple, warm moments.",
      "The artwork for Hygge has been created by Rebeca Khamlichi, whose artistic vision brings a distinctive visual dimension to the release. Her work complements the atmosphere of the track, extending its concept beyond sound and reinforcing the connection between music and visual art.",
    ].join("\n\n"),
    descriptionEs: [
      "ANMUAR002 continúa el catálogo de anmuar records con Hygge, un lanzamiento de ZONE+.",
      "Un groove deep house que envuelve con calidez. Bajo suave y envolvente junto a un pulso paciente e hipnótico, con cada capa dispuesta para mecer en lugar de apresurar. Se siente como una historia serena contada en el espacio intermedio.",
      "Hygge es la idea danesa de calidez, bienestar y plenitud en los momentos sencillos.",
      "La obra visual de Hygge ha sido creada por Rebeca Khamlichi, cuya visión artística aporta una dimensión visual única al lanzamiento. Su trabajo complementa la atmósfera del tema, ampliando su concepto más allá del sonido y reforzando el vínculo entre la música y el arte visual.",
    ].join("\n\n"),
    pressingDetails: "",
    beatportUrl: "https://www.beatport.com/es/track/hygge/31063861",
    bandcampUrl: "https://anmuar-records.bandcamp.com/track/hygge",
    spotifyUrl: "https://open.spotify.com/track/4sCMxan1BJcwiQXjzEIT5V",
    order: 4,
    tracklist: [
      {
        id: "anmuar002-1",
        position: "1",
        title: "ZONE+ — Hygge",
        duration: "06:35",
        durationSec: 395,
        previewUrl: "/audio/anm-051-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000002",
      priceCents: 1200,
      currency: "EUR",
      stockQty: 999,
      reservedQty: 0,
      status: "in_stock",
    },
  },
  {
    id: "anmuar001",
    slug: "anmuar001-nebu-mitte-winter",
    catalogNumber: "ANMUAR001",
    sku: "ANMUAR001",
    purchaseMode: "external_digital",
    title: "Winter",
    artist: "Nebu Mitte",
    format: "digital",
    formatLabel: "Single",
    formatLabelEs: "Single",
    releaseDate: "11.09.2026",
    year: 2026,
    coverUrl: "/artworks/anmuar001.jpg",
    accentColor: "ochre",
    description: [
      "ANMUAR001 opens the catalogue of anmuar records with Winter, the inaugural release by Nebu Mitte.",
      "Founded by Nebu Mitte, anmuar records was created as a home for thoughtful, immersive and timeless electronic music, where every release is guided by atmosphere, emotion and artistic intention.",
      "As the label's first chapter, Winter introduces the musical identity that will define anmuar records, thoughtful, immersive and timeless electronic music shaped by emotion as much as groove, for both the dancefloor and deep listening.",
      "Arriving as summer slowly gives way to a new season, Winter explores the quiet beauty of colder days. It isn't simply about winter itself, but about memory, the calm that follows movement, the comfort of silence, and the feeling of returning to familiar places after time away.",
      "Built around muted chords, deep grooves and slowly unfolding textures, the track embraces restraint, leaving space for emotion to emerge naturally.",
      "Rather than chasing moments of excess, Winter embraces atmosphere. It evokes the nostalgia of shorter days, soft light and crisp air.",
    ].join("\n\n"),
    descriptionEs: [
      "ANMUAR001 inaugura el catálogo de anmuar records con Winter, el primer lanzamiento de Nebu Mitte.",
      "Fundado por Nebu Mitte, anmuar records nace como un hogar para la música electrónica reflexiva, inmersiva y atemporal, donde cada lanzamiento se guía por la atmósfera, la emoción y la intención artística.",
      "Como primer capítulo del sello, Winter presenta la identidad musical que definirá a anmuar records: electrónica reflexiva, envolvente y atemporal moldeada tanto por la emoción como por el groove, pensada para la pista de baile y para la escucha profunda.",
      "Llegando cuando el verano cede lentamente paso a una nueva estación, Winter explora la belleza silenciosa de los días más fríos. No habla solo del invierno, sino de la memoria, la calma que sigue al movimiento, el refugio del silencio y la sensación de regresar a lugares conocidos tras un tiempo lejos.",
      "Construido sobre acordes contenidos, grooves profundos y texturas que se despliegan con calma, el tema abraza la contención dejando espacio para que la emoción surja de forma natural.",
      "Lejos del exceso, Winter abraza la atmósfera y evoca la nostalgia de los días más cortos, la luz suave y el aire limpio.",
    ].join("\n\n"),
    pressingDetails: "",
    beatportUrl: "https://www.beatport.com/es/track/winter/30079429",
    bandcampUrl: "https://anmuar-records.bandcamp.com/track/winter",
    spotifyUrl: "https://open.spotify.com/track/6qMKmiikyppPpbz2rCr2MD",
    order: 5,
    tracklist: [
      {
        id: "anmuar001-1",
        position: "1",
        title: "Nebu Mitte — Winter",
        duration: "07:18",
        durationSec: 438,
        previewUrl: "/audio/anm-047-a1.wav",
      },
    ],
    inventory: {
      inventoryId: "11111111-1111-4111-8111-000000000001",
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
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    sessionDuration: "1h 02m",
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
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    sessionDuration: "58m",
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
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    sessionDuration: "1h 12m",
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
    soundcloudUrl: "https://soundcloud.com/anmuar-records",
    sessionDuration: "54m",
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
