import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const artworksDir = path.join(root, "public", "artworks");
const audioDir = path.join(root, "public", "audio");

fs.mkdirSync(artworksDir, { recursive: true });
fs.mkdirSync(audioDir, { recursive: true });

const ACCENTS = {
  cobalt: "#1E4FFF",
  ochre: "#D9B81A",
  crimson: "#D62839",
  emerald: "#10A364",
  magenta: "#C245B6",
};

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// -----------------------------------------------------------------------------
// 1. BESPOKE CIRCULAR MODERNIST ARCHIVAL ARTWORKS (SVG)
// -----------------------------------------------------------------------------
function buildCircularSleeve({
  code,
  subtitle,
  bg,
  fg,
  muted,
  accentA,
  accentB,
  seedOffset = 0,
  variant = "concentric",
}) {
  const safeCode = escapeXml(code);
  const safeSubtitle = escapeXml(subtitle);
  const rings = [];
  for (let i = 0; i < 9; i++) {
    const r = 64 + i * 24;
    const cx = 400 + Math.sin(i * 0.7 + seedOffset) * (variant === "offset" ? 18 : 4);
    const cy = 400 + Math.cos(i * 0.6 + seedOffset) * (variant === "offset" ? 14 : 4);
    const stroke =
      i === 3 ? accentA : i === 7 ? accentB : muted;
    const opacity = i === 3 || i === 7 ? "0.95" : "0.26";
    const dash = i % 3 === 1 ? 'stroke-dasharray="2 6"' : "";
    rings.push(
      `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="1.2" opacity="${opacity}" ${dash} />`
    );
  }

  const extra =
    variant === "arc"
      ? `
      <path d="M 160 400 A 240 240 0 0 1 640 400" fill="none" stroke="${accentA}" stroke-width="1.5" />
      <path d="M 220 400 A 180 180 0 0 0 580 400" fill="none" stroke="${accentB}" stroke-width="1.2" />
      <line x1="120" y1="400" x2="680" y2="400" stroke="${muted}" stroke-width="1" opacity="0.35" />
      `
      : variant === "orbital"
      ? `
      <ellipse cx="400" cy="400" rx="285" ry="125" transform="rotate(-24 400 400)" fill="none" stroke="${accentA}" stroke-width="1.3" />
      <ellipse cx="400" cy="400" rx="285" ry="125" transform="rotate(34 400 400)" fill="none" stroke="${accentB}" stroke-width="1" opacity="0.85" />
      <circle cx="400" cy="400" r="14" fill="${fg}" />
      `
      : `
      <line x1="400" y1="90" x2="400" y2="710" stroke="${muted}" stroke-width="1" opacity="0.22" />
      <line x1="90" y1="400" x2="710" y2="400" stroke="${muted}" stroke-width="1" opacity="0.22" />
      <circle cx="400" cy="400" r="22" fill="none" stroke="${accentA}" stroke-width="1.5" />
      <circle cx="400" cy="400" r="4" fill="${accentA}" />
      `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <rect width="800" height="800" fill="${bg}" />
  <rect x="28" y="28" width="744" height="744" fill="none" stroke="${muted}" stroke-width="1" opacity="0.25" />
  <!-- Subtle archival disc impression -->
  <circle cx="400" cy="400" r="292" fill="none" stroke="${fg}" stroke-width="1" opacity="0.16" />
  ${rings.join("\n  ")}
  ${extra}
  <!-- Precision chromatic registration marks -->
  <circle cx="52" cy="52" r="3.5" fill="${accentA}" />
  <circle cx="748" cy="52" r="3.5" fill="${accentB}" />
  <line x1="28" y1="734" x2="772" y2="734" stroke="${muted}" stroke-width="1" opacity="0.22" />
  <text x="52" y="758" font-family="monospace" font-size="13" letter-spacing="3" fill="${fg}" opacity="0.85">${safeCode}</text>
  <text x="748" y="758" text-anchor="end" font-family="monospace" font-size="11" letter-spacing="2.5" fill="${muted}" opacity="0.85">${safeSubtitle}</text>
</svg>`;
}

const sleeves = [
  // Three foundational circular reference works
  {
    file: "anmuar1.svg",
    code: "ANMUAR // WORK I",
    subtitle: "COBALT — EMERALD STUDY",
    bg: "#0D0D0D",
    fg: "#F4F3EF",
    muted: "#9A9992",
    accentA: ACCENTS.cobalt,
    accentB: ACCENTS.emerald,
    seedOffset: 0.2,
    variant: "orbital",
  },
  {
    file: "anmuar2.svg",
    code: "ANMUAR // WORK II",
    subtitle: "OCHRE — CRIMSON STUDY",
    bg: "#EFECE5",
    fg: "#0A0A0A",
    muted: "#6B6A64",
    accentA: ACCENTS.ochre,
    accentB: ACCENTS.crimson,
    seedOffset: 1.4,
    variant: "arc",
  },
  {
    file: "anmuar3.svg",
    code: "ANMUAR // WORK III",
    subtitle: "MAGENTA — COBALT STUDY",
    bg: "#121212",
    fg: "#F4F3EF",
    muted: "#8C8B84",
    accentA: ACCENTS.magenta,
    accentB: ACCENTS.cobalt,
    seedOffset: 2.7,
    variant: "offset",
  },
  // 6 Record Sleeves (ANM-047 .. ANM-052)
  {
    file: "anm-052.svg",
    code: "ANM-052 // 180G LP",
    subtitle: "KAIRO & SORA — LIMINAL HORIZON",
    bg: "#101010",
    fg: "#F4F3EF",
    muted: "#8E8D86",
    accentA: ACCENTS.cobalt,
    accentB: ACCENTS.emerald,
    seedOffset: 0.5,
    variant: "orbital",
  },
  {
    file: "anm-051.svg",
    code: "ANM-051 // LTD 300",
    subtitle: "MARTA VEGA — SOLAR DRIFT",
    bg: "#EAE7DF",
    fg: "#0A0A0A",
    muted: "#696861",
    accentA: ACCENTS.ochre,
    accentB: ACCENTS.cobalt,
    seedOffset: 1.9,
    variant: "arc",
  },
  {
    file: "anm-050.svg",
    code: "ANM-050 // 12\" VINYL",
    subtitle: "NUNO ALVES — SUBTERRANEAN DUBS",
    bg: "#151515",
    fg: "#F4F3EF",
    muted: "#85847D",
    accentA: ACCENTS.emerald,
    accentB: ACCENTS.ochre,
    seedOffset: 3.1,
    variant: "concentric",
  },
  {
    file: "anm-049.svg",
    code: "ANM-049 // ARCHIVE",
    subtitle: "SOLARNO — NOCTURNE 04",
    bg: "#121111",
    fg: "#F4F3EF",
    muted: "#8E8A87",
    accentA: ACCENTS.crimson,
    accentB: ACCENTS.magenta,
    seedOffset: 4.2,
    variant: "offset",
  },
  {
    file: "anm-048.svg",
    code: "ANM-048 // 2XLP",
    subtitle: "VARIOUS ARTISTS — FAUNA & RESONANCE",
    bg: "#ECEAE3",
    fg: "#0A0A0A",
    muted: "#6B6A64",
    accentA: ACCENTS.magenta,
    accentB: ACCENTS.emerald,
    seedOffset: 5.0,
    variant: "orbital",
  },
  {
    file: "anm-047.svg",
    code: "ANM-047 // DIGITAL",
    subtitle: "H. KOWALSKI — STILLNESS FIELD",
    bg: "#161615",
    fg: "#F4F3EF",
    muted: "#8C8B84",
    accentA: ACCENTS.cobalt,
    accentB: ACCENTS.magenta,
    seedOffset: 6.3,
    variant: "concentric",
  },
];

for (const s of sleeves) {
  fs.writeFileSync(path.join(artworksDir, s.file), buildCircularSleeve(s), "utf8");
}

// Editorial architectural / acoustic plate SVGs for #spaces & #studio
function buildEditorialPlate({ code, title, accent, mode = "space" }) {
  const safeCode = escapeXml(code);
  const safeTitle = escapeXml(title);
  const lines = [];
  if (mode === "space") {
    for (let i = 0; i < 14; i++) {
      const y = 70 + i * 32;
      lines.push(
        `<line x1="48" y1="${y}" x2="912" y2="${y}" stroke="#F4F3EF" stroke-width="0.7" opacity="${(0.08 + (i % 3) * 0.04).toFixed(2)}" />`
      );
    }
    lines.push(`<circle cx="480" cy="270" r="155" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.9" />`);
    lines.push(`<circle cx="480" cy="270" r="95" fill="none" stroke="#F4F3EF" stroke-width="0.9" opacity="0.35" stroke-dasharray="3 5" />`);
    lines.push(`<circle cx="480" cy="270" r="3.5" fill="${accent}" />`);
  } else {
    for (let i = 0; i < 42; i++) {
      const x = 64 + i * 20;
      const h = 30 + Math.abs(Math.sin(i * 0.45) * 140 + Math.cos(i * 0.21) * 55);
      const y1 = 270 - h / 2;
      const y2 = 270 + h / 2;
      const stroke = i === 21 || i === 22 ? accent : "#F4F3EF";
      const op = i === 21 || i === 22 ? "0.95" : "0.28";
      lines.push(`<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="1.2" opacity="${op}" />`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
  <rect width="960" height="540" fill="#0F0F0F" />
  <rect x="24" y="24" width="912" height="492" fill="none" stroke="#F4F3EF" stroke-width="1" opacity="0.16" />
  ${lines.join("\n  ")}
  <circle cx="48" cy="48" r="3" fill="${accent}" />
  <text x="64" y="52" font-family="monospace" font-size="11" letter-spacing="3" fill="#F4F3EF" opacity="0.75">${safeCode}</text>
  <text x="912" y="494" text-anchor="end" font-family="monospace" font-size="11" letter-spacing="2.5" fill="#9A9992">${safeTitle}</text>
</svg>`;
}

const editorialPlates = [
  { file: "space-01.svg", code: "SPC-01 // LISBOA", title: "CASA TERRA ACOUSTIC PAVILION", accent: ACCENTS.magenta, mode: "space" },
  { file: "space-02.svg", code: "SPC-02 // BARCELONA", title: "GALERIA NUA 8-CH FIELD", accent: ACCENTS.cobalt, mode: "space" },
  { file: "space-03.svg", code: "SPC-03 // MADRID", title: "HOTEL MONOLITO LISTENING ROOM", accent: ACCENTS.ochre, mode: "space" },
  { file: "space-04.svg", code: "SPC-04 // MENORCA", title: "SOLSTICE OPEN-AIR DOME", accent: ACCENTS.emerald, mode: "space" },
  { file: "studio-01.svg", code: "STD-01 // SONIC ID", title: "ATELIER NORTE AUDITORY SYSTEM", accent: ACCENTS.cobalt, mode: "studio" },
  { file: "studio-02.svg", code: "STD-02 // FILM SCORE", title: "SILENCIO DE SAL (35MM)", accent: ACCENTS.crimson, mode: "studio" },
  { file: "studio-03.svg", code: "STD-03 // EXHIBITION", title: "BIENAL DE ARQUITECTURA", accent: ACCENTS.magenta, mode: "studio" },
  { file: "studio-04.svg", code: "STD-04 // GENERATIVE", title: "CIRCADIAN LOBBY ENGINE", accent: ACCENTS.emerald, mode: "studio" },
];

for (const plate of editorialPlates) {
  fs.writeFileSync(path.join(artworksDir, plate.file), buildEditorialPlate(plate), "utf8");
}

// Hero poster SVG (low weight, cinematic dark editorial frame)
const heroPosterSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <radialGradient id="g" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#1A1A1A" />
      <stop offset="65%" stop-color="#0C0C0C" />
      <stop offset="100%" stop-color="#070707" />
    </radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#g)" />
  <circle cx="800" cy="450" r="360" fill="none" stroke="#F4F3EF" stroke-width="0.9" opacity="0.14" />
  <circle cx="800" cy="450" r="280" fill="none" stroke="#1E4FFF" stroke-width="1" opacity="0.45" />
  <circle cx="800" cy="450" r="210" fill="none" stroke="#F4F3EF" stroke-width="0.8" opacity="0.18" stroke-dasharray="2 8" />
  <circle cx="800" cy="450" r="140" fill="none" stroke="#C245B6" stroke-width="0.9" opacity="0.38" />
  <line x1="0" y1="450" x2="1600" y2="450" stroke="#F4F3EF" stroke-width="0.7" opacity="0.08" />
  <line x1="800" y1="0" x2="800" y2="900" stroke="#F4F3EF" stroke-width="0.7" opacity="0.08" />
</svg>`;
fs.writeFileSync(path.join(artworksDir, "hero-poster.svg"), heroPosterSvg, "utf8");

// -----------------------------------------------------------------------------
// 2. SYNTHESIZED DEEP MINIMAL / DUB ELECTRONIC WAV PREVIEWS (10s seamless loops)
// -----------------------------------------------------------------------------
function writeWav(filePath, samples, sampleRate = 22050) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = samples.length * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }

  fs.writeFileSync(filePath, buffer);
}

function synthesizeDeepTrack({ rootHz, chordRatios, bpm, durationSec = 10, dubFactor = 0.5 }) {
  const sr = 22050;
  const total = sr * durationSec;
  const out = new Float32Array(total);
  const beatSec = 60 / bpm;

  for (let i = 0; i < total; i++) {
    const t = i / sr;
    const beatPos = (t % beatSec) / beatSec;
    const barPos = (t % (beatSec * 4)) / (beatSec * 4);

    // Warm sub kick on quarter notes
    const kickEnv = Math.exp(-beatPos * 14);
    const kickPitch = 46 + 90 * Math.exp(-beatPos * 28);
    const kick = Math.sin(2 * Math.PI * kickPitch * (beatPos * beatSec)) * kickEnv * 0.36;

    // Deep dub chord pulse (syncopated)
    const chordGate = Math.exp(-(((t + beatSec * 0.5) % (beatSec * 2)) / (beatSec * 2)) * 4.5);
    const lfo = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.12 * t);
    let pad = 0;
    for (let c = 0; c < chordRatios.length; c++) {
      const f = rootHz * chordRatios[c];
      pad += Math.sin(2 * Math.PI * f * t + Math.sin(2 * Math.PI * 0.25 * t) * dubFactor) * (0.14 / chordRatios.length);
    }
    const chord = pad * (0.35 + 0.65 * chordGate) * (0.65 + 0.35 * lfo);

    // Subtle analog off-beat texture pulse
    const hatPos = ((t + beatSec * 0.5) % beatSec) / beatSec;
    const hatEnv = Math.exp(-hatPos * 38);
    const noise = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 2 - 1;
    const hat = noise * hatEnv * 0.045;

    // Sub bassline movement
    const bassFreq = barPos > 0.75 ? rootHz * 0.75 : rootHz * 0.5;
    const bass = Math.sin(2 * Math.PI * bassFreq * t) * 0.2;

    // Fade in/out envelope for smooth looping
    const fadeIn = Math.min(1, t / 0.4);
    const fadeOut = Math.min(1, (durationSec - t) / 0.5);

    out[i] = (kick + chord + hat + bass) * fadeIn * fadeOut * 0.82;
  }
  return out;
}

const audioSpecs = [
  { file: "anm-052-a1.wav", rootHz: 110, chordRatios: [1, 1.189, 1.498, 1.782], bpm: 120, dubFactor: 0.4 },
  { file: "anm-051-a1.wav", rootHz: 130.8, chordRatios: [1, 1.25, 1.5, 1.875], bpm: 118, dubFactor: 0.65 },
  { file: "anm-050-a1.wav", rootHz: 98, chordRatios: [1, 1.189, 1.498, 2.0], bpm: 124, dubFactor: 0.8 },
  { file: "anm-049-a1.wav", rootHz: 103.8, chordRatios: [1, 1.189, 1.414, 1.782], bpm: 122, dubFactor: 0.55 },
  { file: "anm-048-a1.wav", rootHz: 123.5, chordRatios: [1, 1.25, 1.5, 1.782], bpm: 115, dubFactor: 0.35 },
  { file: "anm-047-a1.wav", rootHz: 87.3, chordRatios: [1, 1.333, 1.5, 2.0], bpm: 104, dubFactor: 0.25 },
  { file: "studio-excerpt-01.wav", rootHz: 146.8, chordRatios: [1, 1.189, 1.5, 1.875], bpm: 110, dubFactor: 0.5 },
  { file: "studio-excerpt-02.wav", rootHz: 92.5, chordRatios: [1, 1.25, 1.5, 2.0], bpm: 98, dubFactor: 0.7 },
];

for (const spec of audioSpecs) {
  const wavData = synthesizeDeepTrack(spec);
  writeWav(path.join(audioDir, spec.file), wavData);
}

console.log(`Generated ${sleeves.length + editorialPlates.length + 1} artworks and ${audioSpecs.length} audio previews.`);
