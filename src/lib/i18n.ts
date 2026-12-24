export type Locale = "es" | "en";

export const UI_DICT = {
  es: {
    nav: {
      records: "Records",
      spaces: "Spaces",
      studio: "Studio",
      care: "Care",
      contact: "Contacto",
      bag: "Bolsa",
      channels: "Redes",
      language: "Idioma",
    },
    hero: {
      pillars: "Animales · Música · Arte",
      pause: "Pausar",
      play: "Reproducir",
      soundOff: "Sin Audio",
      soundOn: "Con Audio",
      headline: "Resonancia, quietud y archivo físico.",
      subline:
        "Sello independiente de música electrónica, curaduría acústica espacial y plataforma artística.",
      listenPrefix: "Escuchar",
      pausePrefix: "Pausar",
      enterCatalogue: "Entrar al Catálogo ↓",
    },
    records: {
      eyebrow: "Records",
      catalogueTitle: "Catálogo en Vinilo",
      catalogueDigitalTitle: "Catálogo de Lanzamientos",
      soundcloudTitle: "Archivo SoundCloud",
      tabCatalogue: "Catálogo Vinilo",
      tabCatalogueDigital: "Lanzamientos",
      tabSoundcloud: "Archivo SoundCloud",
      filterAll: "Todos",
      filterLimited: "Limitada",
      filterDigital: "Digital",
      statusAll: "Todo Estado",
      statusInStock: "En Stock",
      statusPreorder: "Preventa",
      statusSoldOut: "Agotado",
      emptyFilter: "No hay lanzamientos con los filtros seleccionados.",
      tracklist: "Tracklist",
      addBag: "+ Bolsa",
      preorder: "Preventa",
      soldOut: "Agotado",
      getRelease: "Tiendas ↗",
      digitalBadge: "Digital",
      availableOn: "Disponible en Tiendas Digitales",
      directEdition: "Edición Física Directa",
      digitalNote: "Distribución oficial en formato lossless vía Bandcamp, Beatport y plataformas.",
      leftSuffix: "disponibles",
      tracklistHeading: "Tracklist y Preescucha Instantánea",
      clickToListen: "Clic para escuchar",
      scIndexed: "Stream completo indexado en SoundCloud",
      addToBagCta: "Añadir a la Bolsa",
      preorderCta: "Reservar Edición",
      soldOutCta: "Edición Agotada",
      cutSpeedLabel: "Formato / Corte",
      stockistsLabel: "Tiendas / Distribución",
      repressTitle: "Avisar si hay repress",
      repressPlaceholder: "tu@email.com",
      repressCta: "Avisarme",
      repressSaved: "Te avisaremos si se reimprime esta referencia.",
      vinylListLabel: "Lista Privada de Vinilo",
      vinylListDesc: "Avisos prioritarios de prensajes limitados (300 copias) y restocks.",
      vinylListDigitalLabel: "Lista Privada de Lanzamientos",
      vinylListDigitalDesc: "Avisos prioritarios de nuevos lanzamientos digitales, promos y futuras ediciones en vinilo.",
      vinylListCta: "Suscribirme",
      vinylListDone: "Añadido a la lista privada de ANMUAR.",
    },
    soundcloud: {
      heading: "Archivo SoundCloud — Mixes, Live Sets y Podcasts",
      syncedLive: "Sincronizado en Vivo",
      archivalIndex: "Índice de Archivo",
      profile: "Perfil SoundCloud",
      playMix: "[ ESCUCHAR MIX ]",
      pauseMix: "[ PAUSAR ]",
    },
    cart: {
      title: "Bolsa de Vinilos",
      emptyTitle: "Tu bolsa de archivo está vacía",
      emptyDesc:
        "Explora el catálogo de ANMUAR para añadir prensajes en 180g, ediciones limitadas o descargas digitales sin pérdida.",
      shippingHeading: "Envío en Mailer Reforzado para Vinilo",
      freeOver: "Gratis desde",
      free: "GRATIS",
      subtotal: "Subtotal",
      estimatedShipping: "Envío Estimado",
      digitalDelivery: "Entrega Digital",
      complimentary: "INCLUIDO",
      total: "Total (EUR)",
      verifying: "Verificando inventario...",
      checkoutCta: "Finalizar con Stripe Checkout",
      footerNote:
        "Stock y precios verificados atómicamente en servidor mediante Supabase + Stripe.",
      shippingLabels: {
        "spain-tracked": {
          label: "España — Mailer Reforzado con Seguimiento",
          eta: "2–4 días laborables",
        },
        "eu-tracked": {
          label: "Unión Europea — Mensajería con Seguimiento",
          eta: "4–7 días laborables",
        },
        "worldwide-tracked": {
          label: "Internacional — Correo Aéreo Certificado",
          eta: "7–14 días laborables",
        },
      } as Record<string, { label: string; eta: string }>,
    },
    spaces: {
      eyebrow: "Spaces",
      headline: "El sonido como arquitectura.",
      intro:
        "Curaduría acústica a medida, salas de escucha e instalaciones sonoras multicanal para casas culturales, galerías y hoteles de autor.",
      specSystem: "Sistema",
      specArray: "Canales",
      specCycle: "Ciclo",
      specEnvelope: "Espacio",
      hearRoom: "Escuchar Atmósfera",
      pauseRoom: "Pausar Atmósfera",
      collaborationsTitle: "Colaboraciones Seleccionadas",
      datesTitle: "Próximas Sesiones y Showcases",
      datesCta: "Info / RA ↗",
    },
    studio: {
      eyebrow: "Studio",
      headline: "Coherencia frente al ruido.",
      intro:
        "Dirección sonora, identidades auditivas, bandas sonoras originales y diseño acústico espacial para instituciones culturales y estudios visionarios.",
      process: [
        {
          step: "01",
          title: "Auditoría Acústica",
          detail:
            "Mapeo de reverberación arquitectónica, cadencia de marca y contexto real de escucha.",
        },
        {
          step: "02",
          title: "Gramática Sonora",
          detail:
            "Síntesis hardware, grabaciones de campo y composiciones a medida con calidez analógica.",
        },
        {
          step: "03",
          title: "Integración Espacial",
          detail:
            "Masterización en vinilo, mezclas cinematográficas 5.1 y sistemas multicanal para espacios.",
        },
      ],
      listenStudy: "Escuchar Estudio",
      pauseStudy: "Pausar Estudio",
    },
    care: {
      eyebrow: "Care",
      headline: "Preservar la materia, el sonido y la vida.",
      intro:
        "Guías prácticas de conservación de vinilo y escucha consciente, junto al compromiso fundacional de ANMUAR con santuarios de bienestar animal.",
    },
    contact: {
      eyebrow: "05 / #CONTACT — MESA DIRECTA",
      headline: "Diálogo, booking y colaboraciones.",
      intro:
        "Para contrataciones internacionales de DJ, consultoría acústica espacial, distribución en tiendas de vinilo, prensa o colaboraciones con santuarios animales.",
      generalLabel: "General y Sello",
      bookingLabel: "Booking y Curaduría",
      pressLabel: "Prensa y Tiendas",
      coordsLabel: "Coordenadas",
      nameLabel: "Nombre / Colectivo *",
      emailLabel: "Correo Electrónico *",
      deptLabel: "Departamento",
      subjectLabel: "Asunto *",
      messageLabel: "Mensaje *",
      namePlaceholder: "Elena Vance / Sala Nua",
      emailPlaceholder: "tu@estudio.com",
      subjectPlaceholder: "Consultoría acústica sala de escucha",
      messagePlaceholder:
        "Comparte detalles del espacio, fechas, enlaces o propuesta...",
      encryptedNote:
        "Transmisión cifrada · Registrada en mesa de servicio Supabase.",
      sending: "Enviando...",
      sendCta: "Enviar Mensaje",
      successFallback:
        "Mensaje recibido. El equipo de ANMUAR responderá en menos de 48 horas.",
      errorFallback: "Revisa los campos señalados e inténtalo de nuevo.",
      networkError:
        "Error de red al enviar. Escríbenos directamente por correo.",
      channels: [
        { value: "booking", label: "Booking y Curaduría DJ" },
        { value: "spaces", label: "Spaces y Consultoría Acústica" },
        { value: "studio", label: "Studio, Encargos y Bandas Sonoras" },
        { value: "press", label: "Prensa, Promos y Distribución" },
        { value: "care", label: "ANMUAR Care e Iniciativas Animales" },
        { value: "general", label: "Mesa General" },
      ],
      cmsLink: "CMS Editorial",
      demosTitle: "Envío de Demos y Press Kit",
      demosRule:
        "Demos: únicamente enlaces privados de SoundCloud con descarga habilitada (no aceptamos adjuntos MP3).",
      pressKitCta: "Solicitar Press Kit / Technical Rider →",
    },
    player: {
      listen: "Escuchar",
      deck: "Deck",
      queue: "Cola",
      playbackQueue: "Cola de Reproducción",
      clearUpcoming: "Limpiar Cola",
      emptyQueue:
        "La cola está vacía. Selecciona cualquier vinilo o mix de SoundCloud para empezar.",
      minimize: "Minimizar reproductor",
    },
  },
  en: {
    nav: {
      records: "Records",
      spaces: "Spaces",
      studio: "Studio",
      care: "Care",
      contact: "Contact",
      bag: "Bag",
      channels: "Channels",
      language: "Language",
    },
    hero: {
      pillars: "Animals · Music · Art",
      pause: "Pause",
      play: "Play",
      soundOff: "Sound Off",
      soundOn: "Sound On",
      headline: "Resonance, stillness, and physical archive.",
      subline:
        "Independent electronic label, spatial acoustics, and art platform.",
      listenPrefix: "Listen",
      pausePrefix: "Pause",
      enterCatalogue: "Enter Catalogue ↓",
    },
    records: {
      eyebrow: "Records",
      catalogueTitle: "Vinyl Catalogue",
      catalogueDigitalTitle: "Release Catalogue",
      soundcloudTitle: "SoundCloud Archive",
      tabCatalogue: "Vinyl Catalogue",
      tabCatalogueDigital: "Releases",
      tabSoundcloud: "SoundCloud Archive",
      filterAll: "All",
      filterLimited: "Limited",
      filterDigital: "Digital",
      statusAll: "All Status",
      statusInStock: "In Stock",
      statusPreorder: "Preorder",
      statusSoldOut: "Sold Out",
      emptyFilter: "No releases match the selected filters.",
      tracklist: "Tracklist",
      addBag: "+ Bag",
      preorder: "Preorder",
      soldOut: "Sold Out",
      getRelease: "Get / Listen ↗",
      digitalBadge: "Digital",
      availableOn: "Available on Digital Stores",
      directEdition: "Direct Physical Edition",
      digitalNote: "Distributed in lossless audio via official digital stores.",
      leftSuffix: "left",
      tracklistHeading: "Tracklist & Instant Preview",
      clickToListen: "Click to listen",
      scIndexed: "Full Stream Indexed on SoundCloud",
      addToBagCta: "Add to Bag",
      preorderCta: "Preorder Edition",
      soldOutCta: "Archive Sold Out",
      cutSpeedLabel: "Format / Cut",
      stockistsLabel: "Stores & Stockists",
      repressTitle: "Notify on Repress",
      repressPlaceholder: "you@email.com",
      repressCta: "Notify Me",
      repressSaved: "You will be notified if this edition is repressed.",
      vinylListLabel: "Private Vinyl List",
      vinylListDesc: "First-pressing alerts for 300-copy vinyl editions and restocks.",
      vinylListDigitalLabel: "Private Release List",
      vinylListDigitalDesc: "First alerts for new digital releases, Bandcamp promos, and upcoming vinyl pressings.",
      vinylListCta: "Join List",
      vinylListDone: "Added to the ANMUAR private release list.",
    },
    soundcloud: {
      heading: "SoundCloud Archive — Mixes, Live Sets & Podcasts",
      syncedLive: "Synced Live",
      archivalIndex: "Archival Index",
      profile: "SoundCloud Profile",
      playMix: "[ PLAY MIX ]",
      pauseMix: "[ PAUSE ]",
    },
    cart: {
      title: "Vinyl Bag",
      emptyTitle: "Your archival bag is empty",
      emptyDesc:
        "Explore the ANMUAR vinyl catalogue to add 180g pressings, limited editions, or lossless digital releases.",
      shippingHeading: "Reinforced Vinyl Mailer Shipping",
      freeOver: "Free over",
      free: "FREE",
      subtotal: "Subtotal",
      estimatedShipping: "Estimated Shipping",
      digitalDelivery: "Digital Delivery",
      complimentary: "COMPLIMENTARY",
      total: "Total (EUR)",
      verifying: "Verifying Inventory...",
      checkoutCta: "Proceed to Stripe Checkout",
      footerNote:
        "Stock & pricing verified atomically server-side via Supabase + Stripe.",
      shippingLabels: {
        "spain-tracked": {
          label: "Spain — Tracked Reinforced Mailer",
          eta: "2–4 business days",
        },
        "eu-tracked": {
          label: "European Union — Tracked Courier",
          eta: "4–7 business days",
        },
        "worldwide-tracked": {
          label: "Worldwide — Registered Air Mailer",
          eta: "7–14 business days",
        },
      } as Record<string, { label: string; eta: string }>,
    },
    spaces: {
      eyebrow: "Spaces",
      headline: "Sound as architecture.",
      intro:
        "Tailored acoustic curation, listening rooms, and multi-channel sound installations for cultural houses and hospitality venues.",
      specSystem: "System",
      specArray: "Array",
      specCycle: "Cycle",
      specEnvelope: "Space",
      hearRoom: "Hear the Room",
      pauseRoom: "Pause Room",
      collaborationsTitle: "Selected Collaborations",
      datesTitle: "Upcoming Sessions & Showcases",
      datesCta: "Info / RA ↗",
    },
    studio: {
      eyebrow: "Studio",
      headline: "Coherence over noise.",
      intro:
        "Sonic direction, auditory identities, original film scores, and spatial sound design for cultural institutions.",
      process: [
        {
          step: "01",
          title: "Acoustic Audit",
          detail:
            "Mapping architectural reverb profiles, brand cadence, and listening context.",
        },
        {
          step: "02",
          title: "Sonic Grammar",
          detail:
            "Hardware synthesis, field-recorded impulses, and bespoke compositions.",
        },
        {
          step: "03",
          title: "Spatial Integration",
          detail:
            "Delivery across vinyl lacquer, film theatrical mixes, and multi-channel spaces.",
        },
      ],
      listenStudy: "Listen Study",
      pauseStudy: "Pause Study",
    },
    care: {
      eyebrow: "Care",
      headline: "Preserving matter, sound, and living ecosystems.",
      intro:
        "Practical archival guides for vinyl preservation and conscious listening—paired with ANMUAR’s ongoing commitment to animal sanctuaries.",
    },
    contact: {
      eyebrow: "05 / #CONTACT — DIRECT DESK",
      headline: "Dialogue, booking & collaborations.",
      intro:
        "For international DJ bookings, spatial sound commissions, vinyl wholesale inquiries, promo submissions, or animal sanctuary collaborations.",
      generalLabel: "General & Label",
      bookingLabel: "Booking & Curation",
      pressLabel: "Press & Stockists",
      coordsLabel: "Coordinates",
      nameLabel: "Name / Collective *",
      emailLabel: "Email Address *",
      deptLabel: "Department",
      subjectLabel: "Subject *",
      messageLabel: "Message *",
      namePlaceholder: "Elena Vance / Sala Nua",
      emailPlaceholder: "you@studio.com",
      subjectPlaceholder: "Autumn Listening Room Commission",
      messagePlaceholder:
        "Share venue context, dates, links, or project brief...",
      encryptedNote:
        "Encrypted transmission · Stored via Supabase Service Desk.",
      sending: "Transmitting...",
      sendCta: "Send Dispatch",
      successFallback:
        "Transmission received. The ANMUAR desk will reply within 48 hours.",
      errorFallback: "Please verify the form fields and try again.",
      networkError:
        "Network error sending message. Please reach us directly via email.",
      channels: [
        { value: "booking", label: "Booking & DJ Curation" },
        { value: "spaces", label: "Spaces & Acoustic Consulting" },
        { value: "studio", label: "Studio Commissions & Scores" },
        { value: "press", label: "Press, Promos & Distribution" },
        { value: "care", label: "ANMUAR Care & Sanctuary Initiatives" },
        { value: "general", label: "General Desk" },
      ],
      cmsLink: "Editorial CMS",
      demosTitle: "Demo Submissions & Press Kit",
      demosRule:
        "Demos: private SoundCloud links with downloads enabled only (no MP3 attachments).",
      pressKitCta: "Request Label Press Kit / Technical Rider →",
    },
    player: {
      listen: "Listen",
      deck: "Deck",
      queue: "Queue",
      playbackQueue: "Playback Queue",
      clearUpcoming: "Clear Upcoming",
      emptyQueue:
        "Queue is empty. Select any vinyl preview or SoundCloud mix to begin listening.",
      minimize: "Minimize player",
    },
  },
} as const;

// Spanish editorial translations for seed content (when locale === "es")
export const ES_RECORD_COPY: Record<
  string,
  { formatLabel: string; description: string; pressingDetails: string }
> = {
  "anm-052": {
    formatLabel: "EP Digital · 24-bit WAV / AIFF",
    description:
      "Cuatro movimientos deep-minimal grabados entre Lisboa y Berlín. Acordes dub analógicos disueltos en percusión paciente, diseñados tanto para mixers rotativos nocturnos como para escucha doméstica.",
    pressingDetails:
      "Masterizado en Calyx Berlin · Distribución digital lossless en Bandcamp, Beatport y Juno Download",
  },
  "anm-051": {
    formatLabel: "Digital + Edición de Arte Limitada",
    description:
      "Estudio escultórico en síntesis modular cálida y contención polirrítmica. Incluye lámina circular litográfica numerada a mano; el 15% de los beneficios apoya santuarios de ANMUAR Care.",
    pressingDetails:
      "Masterizado half-speed · Lanzamiento digital lossless en Bandcamp y Beatport",
  },
  "anm-050": {
    formatLabel: "EP Club Digital · WAV / AIFF",
    description:
      "Arquitectura de club precisa construida con delays de muelles, micro-house y subgrave profundo. Ingenierizado para sistemas de sonido de alto rango dinámico.",
    pressingDetails: "Masterizado para club · Disponible en Beatport, Bandcamp y Juno Download",
  },
  "anm-049": {
    formatLabel: "Lanzamiento de Archivo Digital",
    description:
      "Techno minimal hipnótico esculpido desde loops de cinta y armónicos Buchla. Grabado en directo en una sola toma nocturna en Barcelona.",
    pressingDetails: "Grabado en directo en una sola toma · Disponible en tiendas digitales y SoundCloud",
  },
  "anm-048": {
    formatLabel: "Compilación Digital de Archivo",
    description:
      "Ocho artistas sonoros entrelazan grabaciones de campo de fauna ibérica con percusión electrónica orgánica. Dedicado a nuestro pilar de bienestar animal.",
    pressingDetails: "Compilación 8 tracks lossless · 15% destinado a santuarios de ANMUAR Care",
  },
  "anm-047": {
    formatLabel: "Archivo Digital 24-bit WAV + FLAC",
    description:
      "Electrónica espacial ambient y drones electroacústicos compuestos específicamente para entornos de escucha arquitectónica en calidad sin pérdida 24-bit/48kHz.",
    pressingDetails: "Descarga lossless WAV/FLAC · Incluye monografía editorial en PDF",
  },
};

export const ES_SPACE_COPY: Record<
  string,
  { title: string; summary: string; curatorialNotes: string }
> = {
  "spc-01": {
    title: "Nubel, Museo Reina Sofía",
    summary:
      "Curaduría musical y dirección artística a medida conectando la arquitectura del museo con paisajes electrónicos cálidos y narrativos del día a la noche.",
    curatorialNotes:
      "El sonido evoluciona en tres estados deliberados: quietud matinal, texturas orgánicas de tarde y sesiones profundas al caer la noche.",
  },
  "spc-02": {
    title: "Azotea del Círculo de Bellas Artes",
    summary:
      "Curaduría sonora al aire libre y programación de DJs en directo para la azotea cultural más icónica de Madrid, equilibrando claridad acústica y groove contenido.",
    curatorialNotes:
      "Diseñado alrededor de la transición del atardecer sin fatiga sonora, uniendo selectores en vinilo y electrónica melódica sutil.",
  },
  "spc-03": {
    title: "Lovo Bar y Harrison 1933",
    summary:
      "Dirección musical nocturna, programación centrada en vinilo y ajuste acústico de graves cálidos para salas de escucha y coctelería de autor.",
    curatorialNotes:
      "Construido sobre rango dinámico limpio y cercanía conversacional, donde deep minimal, dub y cortes balearic sostienen el espacio.",
  },
  "spc-04": {
    title: "Aarde, Picalagartos y Hard Rock Hotel",
    summary:
      "Identidades musicales a medida y lineups curados para espacios de referencia en Madrid, tratando el sonido como un material arquitectónico esencial.",
    curatorialNotes:
      "Incluye curaduría estacional de catálogo, booking de selectores invitados y coherencia acústica entre salas, terrazas y lounges.",
  },
};

export const ES_STUDIO_COPY: Record<
  string,
  { title: string; discipline: string; summary: string; deliverables: string[] }
> = {
  "std-01": {
    title: "Sistema Auditivo Atelier Norte",
    discipline: "Identidad Auditiva y Diseño Sonoro",
    summary:
      "Gramática sonora contenida que traduce materiales arquitectónicos —caliza, acero cepillado, lino crudo— en texturas microtonales para cine, web y showrooms.",
    deliverables: [
      "Manual de Marca Sonora",
      "6x Stems Ambientales Modulares",
      "Micro-interacciones Digitales",
      "Arquitectura de Showroom",
    ],
  },
  "std-02": {
    title: "Silencio de Sal (Cortometraje 35mm)",
    discipline: "Banda Sonora Original y Mezcla Espacial",
    summary:
      "Partitura electroacústica original y diseño foley para un documental monocromo en 35mm rodado en salinas atlánticas.",
    deliverables: [
      "Score Original 22 Min",
      "Mezcla 5.1 Cine y Binaural",
      'Edición Limitada 7"',
    ],
  },
  "std-03": {
    title: "Dirección Sonora Pabellón Bienal",
    discipline: "Dirección Curatorial y Masterización",
    summary:
      "Dirección sonora integral para cinco salas expositivas conectadas, combinando piezas minimalistas encargadas a medida y pausas de silencio.",
    deliverables: [
      "Paisaje Espacial 5 Salas",
      "Comisariado de Artistas",
      "Calibración In-Situ",
    ],
  },
  "std-04": {
    title: "Motor Circadiano para Hotelería",
    discipline: "Audio Generativo y Curaduría",
    summary:
      "Sistema adaptativo de curaduría musical sincronizado con la luz solar y ocupación en tres propiedades mediterráneas.",
    deliverables: [
      "Arquitectura Musical Circadiana",
      "Actualizaciones Trimestrales",
      "Especificación Acústica",
    ],
  },
};

export const ES_CARE_COPY: Record<
  string,
  {
    categoryLabel: string;
    title: string;
    summary: string;
    principles: string[];
    protocol: { step: string; detail: string }[];
    footnote?: string;
  }
> = {
  "cre-01": {
    categoryLabel: "CUIDADO DEL VINILO",
    title: "Manipulación de Archivo y Conservación del Surco",
    summary:
      "Cada prensaje de 180g de ANMUAR está pensado para durar décadas con claridad dinámica. Un buen cepillado antiestático y lavado ultrasónico preservan cada detalle.",
    principles: [
      "Sujeta el disco solo por el borde exterior y la galleta central para evitar grasas en el surco.",
      "Sustituye fundas de papel por fundas interiores antiestáticas HDPE de archivo.",
      "Limpia los discos nuevos antes de su primera reproducción para retirar restos del prensaje.",
    ],
    protocol: [
      {
        step: "01 / Cepillo Pre-Escucha",
        detail:
          "Coloca el vinilo girando a 33 RPM y apoya ligeramente un cepillo de fibra de carbono durante dos vueltas antes de deslizar hacia el borde exterior.",
      },
      {
        step: "02 / Higiene de Aguja",
        detail:
          "Revisa el diamante semanalmente; cepilla siempre de atrás hacia adelante siguiendo el eje del brazo, nunca lateralmente.",
      },
      {
        step: "03 / Lavado Ultrasónico",
        detail:
          "Utiliza agua destilada con surfactante no iónico (sin alcohol) y seca por vacío completamente antes de enfundar.",
      },
    ],
    footnote:
      "Comprueba el alineamiento de cápsula y fuerza de apoyo cada 6 meses para evitar desgaste desigual.",
  },
  "cre-02": {
    categoryLabel: "CONSERVACIÓN",
    title: "Estabilidad Climática y Almacenamiento Vertical",
    summary:
      "El PVC se deforma irreversiblemente con el calor o la presión lateral. El almacenamiento vertical protege tanto la planitud del disco como la tipografía mate de la carpeta.",
    principles: [
      "Guarda los vinilos estrictamente en vertical a 90°, nunca apilados en horizontal.",
      "Mantén temperatura ambiente entre 18°C y 22°C con humedad relativa del 40%–50%.",
      "Evita luz solar directa UV sobre las portadas para conservar las tintas y el papel.",
    ],
    protocol: [
      {
        step: "01 / Funda Exterior de Polipropileno",
        detail:
          "Guarda el vinilo dentro de su funda antiestática detrás de la carpeta exterior para evitar marcas circulares (ringwear) y roturas de lomo.",
      },
      {
        step: "02 / Separadores cada 35 cm",
        detail:
          "Divide las estanterías para que los discos permanezcan rectos sin presión excesiva entre ellos.",
      },
      {
        step: "03 / Embalaje en Envíos",
        detail:
          "Todos los pedidos de ANMUAR viajan con el disco fuera de la carpeta exterior dentro de mailers con esquinas reforzadas.",
      },
    ],
  },
  "cre-03": {
    categoryLabel: "ESCUCHA CONSCIENTE",
    title: "Escucha Consciente y Presencia Acústica",
    summary:
      "La escucha profunda es un acto de atención. Calibrar la geometría de los monitores y dedicar tiempo ininterrumpido a una cara completa transforma cómo se siente la música.",
    principles: [
      "Triángulo equilátero: sitúa altavoces y punto de escucha equidistantes con leve orientación interior.",
      "Desacopla el giradiscos de vibraciones del suelo mediante bases de pizarra o pies aislantes.",
      "Escucha a volumen moderado (72–78 dB): menor distorsión revela microdinámicas y cuida el oído.",
    ],
    protocol: [
      {
        step: "01 / Respiración de Sala",
        detail:
          "Separa los altavoces al menos 40 cm de la pared trasera para evitar resonancias turbias en graves.",
      },
      {
        step: "02 / Ritual de Cara Completa",
        detail:
          "Silencia notificaciones y escucha los 18 minutos completos de la cara A antes de cambiar de disco.",
      },
      {
        step: "03 / Descanso Auditivo",
        detail:
          "Alterna sesiones largas de club o estudio con silencio acústico para preservar la sensibilidad en agudos.",
      },
    ],
  },
  "cre-04": {
    categoryLabel: "ANMUAR CARE",
    title: "Animales, Música y Arte — Compromiso con Santuarios",
    summary:
      "ANMUAR nace de Animals, Music & Art. El cuidado va más allá del vinilo hacia un apoyo continuo y transparente a santuarios y refugios independientes de rescate animal.",
    principles: [
      "Las ediciones benéficas (como ANM-048 Fauna & Resonance) destinan parte de sus ingresos a santuarios verificados.",
      "Cero materiales ni adhesivos de origen animal en nuestras ediciones, fundas y slipmats.",
      "Contención acústica en eventos al aire libre para proteger la fauna local.",
    ],
    protocol: [
      {
        step: "01 / Asignación Directa",
        detail:
          "El 15% del beneficio neto de ediciones limitadas y benéficas financia atención veterinaria, alimento e infraestructura de refugios.",
      },
      {
        step: "02 / Archivo Transparente",
        detail:
          "Publicamos anualmente los informes de aportaciones y justificantes junto a las organizaciones colaboradoras.",
      },
      {
        step: "03 / Ediciones Colaborativas",
        detail:
          "Artistas, salas y oyentes pueden proponer sesiones o lanzamientos benéficos desde #contact.",
      },
    ],
    footnote:
      "Para colaboraciones con santuarios o ediciones benéficas, selecciona 'ANMUAR Care' en #contact.",
  },
};
