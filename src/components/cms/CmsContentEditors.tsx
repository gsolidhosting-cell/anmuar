"use client";

import React, { useState } from "react";
import { Plus, Trash2, Copy, Check, ChevronDown, ChevronUp } from "lucide-react";
import type {
  AccentColor,
  CareGuide,
  EventDate,
  PartnerLogoItem,
  PurchaseMode,
  RecordFormat,
  SoundCloudFeedItem,
  SpaceProject,
  StudioProject,
  VinylRecord,
} from "@/types/anmuar";
import {
  CmsCard,
  CmsInput,
  CmsSelect,
  CmsTextarea,
  MediaUploadField,
} from "./CmsPrimitives";

const ACCENT_OPTIONS = [
  { value: "cobalt", label: "Azul Cobalto" },
  { value: "ochre", label: "Amarillo Ácido / Ocre" },
  { value: "crimson", label: "Rojo Carmesí" },
  { value: "emerald", label: "Verde Esmeralda" },
  { value: "magenta", label: "Magenta / Lila" },
];

// ---------------------------------------------------------------------------
// 1. RECORDS CATALOGUE EDITOR
// ---------------------------------------------------------------------------
export function RecordsEditor({
  records,
  onChange,
}: {
  records: VinylRecord[];
  onChange: (next: VinylRecord[]) => void;
}) {
  const [openId, setOpenId] = useState<string>(records[0]?.id ?? "");

  const updateRec = (idx: number, patch: Partial<VinylRecord>) => {
    const copy = records.slice();
    copy[idx] = { ...copy[idx], ...patch };
    onChange(copy);
  };

  const addRecord = () => {
    const num = 53 + records.length;
    const id = `anm-0${num}-${Date.now().toString().slice(-3)}`;
    const next: VinylRecord = {
      id,
      slug: id,
      catalogNumber: `ANM-0${num}`,
      sku: `ANM-0${num}-DGTL`,
      purchaseMode: "external_digital",
      title: "New Release",
      artist: "Artist Name",
      format: "digital",
      formatLabel: "Digital EP · 24-bit WAV",
      formatLabelEs: "EP Digital · 24-bit WAV",
      releaseDate: new Date().toISOString().slice(0, 10),
      year: new Date().getFullYear(),
      coverUrl: "/artworks/anmuar3.jpg",
      accentColor: "cobalt",
      description: "",
      descriptionEs: "",
      pressingDetails: "",
      pressingDetailsEs: "",
      bandcampUrl: "",
      beatportUrl: "",
      spotifyUrl: "",
      soundcloudUrl: "https://soundcloud.com/anmuar-records",
      tracklist: [
        {
          id: `${id}-a1`,
          position: "A1",
          title: "Track One",
          duration: "06:00",
          durationSec: 360,
          previewUrl: "/audio/anm-052-a1.wav",
          bpm: 120,
        },
      ],
      order: records.length + 1,
      inventory: {
        inventoryId: id,
        priceCents: 1200,
        currency: "EUR",
        stockQty: 999,
        reservedQty: 0,
        status: "in_stock",
      },
    };
    onChange([next, ...records]);
    setOpenId(id);
  };

  const removeRecord = (idx: number) => {
    const copy = records.filter((_, i) => i !== idx);
    onChange(copy);
  };

  return (
    <CmsCard
      title="Catálogo de Lanzamientos (#records)"
      subtitle="Edita portadas, enlaces de Bandcamp/Beatport/Spotify, audios de preescucha y textos en inglés y español."
      action={
        <button
          type="button"
          onClick={addRecord}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#38BDF8] transition hover:bg-[#38BDF8]/25"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Lanzamiento</span>
        </button>
      }
    >
      <div className="space-y-3">
        {records.map((rec, idx) => {
          const isOpen = openId === rec.id;
          return (
            <div
              key={rec.id}
              className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#060911]"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : rec.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rec.coverUrl || "/artworks/anmuar3.jpg"}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded border border-white/10 bg-black object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">
                      <span className="mr-2 font-mono text-xs text-[#38BDF8]">
                        {rec.catalogNumber}
                      </span>
                      {rec.artist} — {rec.title}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {rec.purchaseMode === "external_digital"
                        ? "Digital (Bandcamp / Beatport)"
                        : rec.purchaseMode === "direct_vinyl"
                        ? "Vinilo Directo (Stripe)"
                        : "Híbrido (Digital + Vinilo)"}{" "}
                      · {rec.tracklist.length} tracks
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => removeRecord(idx)}
                    title="Eliminar"
                    className="rounded-lg p-2 text-slate-500 hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : rec.id)}
                    className="rounded-lg p-2 text-slate-400 hover:text-white"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="space-y-5 border-t border-white/[0.08] p-4 sm:p-5">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <CmsInput
                      label="Referencia (ANM-XXX)"
                      value={rec.catalogNumber}
                      onChange={(v) => updateRec(idx, { catalogNumber: v })}
                    />
                    <CmsInput
                      label="Artista"
                      value={rec.artist}
                      onChange={(v) => updateRec(idx, { artist: v })}
                    />
                    <CmsInput
                      label="Título"
                      value={rec.title}
                      onChange={(v) => updateRec(idx, { title: v })}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <CmsSelect
                      label="Modo de venta"
                      value={rec.purchaseMode}
                      onChange={(v) =>
                        updateRec(idx, { purchaseMode: v as PurchaseMode })
                      }
                      options={[
                        {
                          value: "external_digital",
                          label: "Digital (Tiendas Externas)",
                        },
                        {
                          value: "direct_vinyl",
                          label: "Vinilo Directo (Stripe)",
                        },
                        { value: "both", label: "Ambos (Digital + Vinilo)" },
                      ]}
                    />
                    <CmsSelect
                      label="Formato filtro"
                      value={rec.format}
                      onChange={(v) =>
                        updateRec(idx, { format: v as RecordFormat })
                      }
                      options={[
                        { value: "digital", label: "Digital" },
                        { value: "LP", label: "LP" },
                        { value: '12"', label: '12"' },
                        { value: "limited", label: "Limited" },
                      ]}
                    />
                    <CmsSelect
                      label="Color acento 1px"
                      value={rec.accentColor}
                      onChange={(v) =>
                        updateRec(idx, { accentColor: v as AccentColor })
                      }
                      options={ACCENT_OPTIONS}
                    />
                  </div>

                  <MediaUploadField
                    label="Portada (Cuadrada JPG / PNG)"
                    value={rec.coverUrl}
                    onChange={(v) => updateRec(idx, { coverUrl: v })}
                    folder="covers"
                    accept="image/*"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <CmsInput
                      label="Etiqueta de formato (EN)"
                      value={rec.formatLabel}
                      onChange={(v) => updateRec(idx, { formatLabel: v })}
                    />
                    <CmsInput
                      label="Etiqueta de formato (ES)"
                      value={rec.formatLabelEs || ""}
                      onChange={(v) => updateRec(idx, { formatLabelEs: v })}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <CmsTextarea
                      label="Descripción editorial (EN)"
                      value={rec.description}
                      onChange={(v) => updateRec(idx, { description: v })}
                    />
                    <CmsTextarea
                      label="Descripción editorial (ES)"
                      value={rec.descriptionEs || ""}
                      onChange={(v) => updateRec(idx, { descriptionEs: v })}
                    />
                  </div>

                  {/* External Digital Store Links */}
                  <div className="rounded-lg border border-white/[0.07] bg-[#0B0F19] p-4">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400">
                      Tiendas Digitales y Plataformas (deja vacío las que no uses)
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      <CmsInput
                        label="Bandcamp URL"
                        value={rec.bandcampUrl || ""}
                        onChange={(v) => updateRec(idx, { bandcampUrl: v })}
                        placeholder="https://anmuar.bandcamp.com/..."
                      />
                      <CmsInput
                        label="Beatport URL"
                        value={rec.beatportUrl || ""}
                        onChange={(v) => updateRec(idx, { beatportUrl: v })}
                        placeholder="https://www.beatport.com/..."
                      />
                      <CmsInput
                        label="Juno Download URL"
                        value={rec.junoUrl || ""}
                        onChange={(v) => updateRec(idx, { junoUrl: v })}
                        placeholder="https://www.junodownload.com/..."
                      />
                      <CmsInput
                        label="Spotify URL"
                        value={rec.spotifyUrl || ""}
                        onChange={(v) => updateRec(idx, { spotifyUrl: v })}
                        placeholder="https://open.spotify.com/..."
                      />
                      <CmsInput
                        label="SoundCloud URL"
                        value={rec.soundcloudUrl || ""}
                        onChange={(v) => updateRec(idx, { soundcloudUrl: v })}
                        placeholder="https://soundcloud.com/..."
                      />
                      <CmsInput
                        label="Discogs URL"
                        value={rec.discogsUrl || ""}
                        onChange={(v) => updateRec(idx, { discogsUrl: v })}
                        placeholder="https://www.discogs.com/..."
                      />
                    </div>
                  </div>

                  {/* Tracklist */}
                  <div className="rounded-lg border border-white/[0.07] bg-[#0B0F19] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                        Tracklist y Preescuchas (MP3 / WAV)
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const nextTrack = {
                            id: `${rec.id}-t${rec.tracklist.length + 1}-${Date.now().toString().slice(-3)}`,
                            position: `A${rec.tracklist.length + 1}`,
                            title: "Nuevo Track",
                            duration: "06:00",
                            durationSec: 360,
                            previewUrl: "/audio/anm-052-a1.wav",
                            bpm: 120,
                          };
                          updateRec(idx, {
                            tracklist: [...rec.tracklist, nextTrack],
                          });
                        }}
                        className="text-xs font-medium text-[#38BDF8] hover:underline"
                      >
                        + Añadir track
                      </button>
                    </div>
                    <div className="space-y-3">
                      {rec.tracklist.map((tr, tIdx) => (
                        <div
                          key={tr.id}
                          className="grid gap-2 rounded-lg border border-white/[0.06] bg-[#060911] p-3 sm:grid-cols-12"
                        >
                          <div className="sm:col-span-2">
                            <CmsInput
                              label="Pos."
                              value={tr.position}
                              onChange={(v) => {
                                const tl = rec.tracklist.slice();
                                tl[tIdx] = { ...tl[tIdx], position: v };
                                updateRec(idx, { tracklist: tl });
                              }}
                            />
                          </div>
                          <div className="sm:col-span-4">
                            <CmsInput
                              label="Título"
                              value={tr.title}
                              onChange={(v) => {
                                const tl = rec.tracklist.slice();
                                tl[tIdx] = { ...tl[tIdx], title: v };
                                updateRec(idx, { tracklist: tl });
                              }}
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <CmsInput
                              label="Duración"
                              value={tr.duration}
                              onChange={(v) => {
                                const tl = rec.tracklist.slice();
                                tl[tIdx] = { ...tl[tIdx], duration: v };
                                updateRec(idx, { tracklist: tl });
                              }}
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <MediaUploadField
                              label="Audio Preview"
                              value={tr.previewUrl}
                              onChange={(v) => {
                                const tl = rec.tracklist.slice();
                                tl[tIdx] = { ...tl[tIdx], previewUrl: v };
                                updateRec(idx, { tracklist: tl });
                              }}
                              folder="audio"
                              accept="audio/*"
                              kind="audio"
                            />
                          </div>
                          <div className="flex items-end justify-end sm:col-span-1">
                            <button
                              type="button"
                              onClick={() => {
                                updateRec(idx, {
                                  tracklist: rec.tracklist.filter(
                                    (_, i) => i !== tIdx
                                  ),
                                });
                              }}
                              className="rounded-lg p-2 text-slate-500 hover:text-rose-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </CmsCard>
  );
}

// ---------------------------------------------------------------------------
// 2. SOUNDCLOUD ARCHIVE EDITOR
// ---------------------------------------------------------------------------
export function SoundCloudEditor({
  items,
  onChange,
}: {
  items: SoundCloudFeedItem[];
  onChange: (next: SoundCloudFeedItem[]) => void;
}) {
  const addItem = () => {
    const next: SoundCloudFeedItem = {
      id: `sc-${Date.now()}`,
      title: "ANMUAR Podcast — New Guest Mix",
      artist: "Guest Artist",
      series: "ANMUAR PODCAST",
      kind: "podcast",
      permalink_url: "https://soundcloud.com/anmuar-records",
      duration_ms: 3600000,
      artwork_url: "/artworks/anmuar2.jpg",
      waveform_url: "",
      waveform_bars: Array.from({ length: 48 }, (_, i) =>
        Number((0.25 + 0.65 * Math.abs(Math.sin(i * 0.45))).toFixed(2))
      ),
      created_at: new Date().toISOString(),
      fallbackAudioUrl: "/audio/anm-052-a1.wav",
      location: "Madrid",
    };
    onChange([next, ...items]);
  };

  return (
    <CmsCard
      title="Archivo SoundCloud — Mixes, Live Sets & Podcasts"
      subtitle="Listado editorial de sesiones conectadas al reproductor persistente inferior."
      action={
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/25"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Mix / Set</span>
        </button>
      }
    >
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="space-y-3 rounded-xl border border-white/[0.08] bg-[#060911] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#38BDF8]">
                #{idx + 1} · {item.series || "SOUNDCLOUD"}
              </span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-slate-500 hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <CmsInput
                label="Título del mix / set"
                value={item.title}
                onChange={(v) => {
                  const copy = items.slice();
                  copy[idx] = { ...copy[idx], title: v };
                  onChange(copy);
                }}
              />
              <CmsInput
                label="URL en SoundCloud"
                value={item.permalink_url}
                onChange={(v) => {
                  const copy = items.slice();
                  copy[idx] = { ...copy[idx], permalink_url: v };
                  onChange(copy);
                }}
              />
              <CmsInput
                label="Artista / Selector"
                value={item.artist || ""}
                onChange={(v) => {
                  const copy = items.slice();
                  copy[idx] = { ...copy[idx], artist: v };
                  onChange(copy);
                }}
              />
              <CmsInput
                label="Ciudad / Ubicación"
                value={item.location || ""}
                onChange={(v) => {
                  const copy = items.slice();
                  copy[idx] = { ...copy[idx], location: v };
                  onChange(copy);
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </CmsCard>
  );
}

// ---------------------------------------------------------------------------
// 3. SPACES EDITOR
// ---------------------------------------------------------------------------
export function SpacesEditor({
  spaces,
  onChange,
}: {
  spaces: SpaceProject[];
  onChange: (next: SpaceProject[]) => void;
}) {
  const [openId, setOpenId] = useState(spaces[0]?.id ?? "");

  const updateSpace = (idx: number, patch: Partial<SpaceProject>) => {
    const copy = spaces.slice();
    copy[idx] = { ...copy[idx], ...patch };
    onChange(copy);
  };

  const addSpace = () => {
    const id = `spc-${Date.now().toString().slice(-4)}`;
    const next: SpaceProject = {
      id,
      slug: id,
      code: `SPC-0${spaces.length + 1}`,
      title: "New Space",
      titleEs: "Nuevo Espacio",
      venue: "Venue Name",
      location: "Madrid",
      year: String(new Date().getFullYear()),
      typology: "Acoustic Curation",
      accentColor: "magenta",
      summary: "",
      summaryEs: "",
      curatorialNotes: "",
      curatorialNotesEs: "",
      imageUrl: "/artworks/space-01.jpg",
      specs: {
        acousticSystem: "Custom Point-Source",
        channels: "4.1 Spatial",
        programCycle: "Day-to-Night",
        surfaceArea: "240 m²",
      },
    };
    onChange([...spaces, next]);
    setOpenId(id);
  };

  return (
    <CmsCard
      title="Spaces & Instalaciones Acústicas (#spaces)"
      subtitle="Salas, hoteles y espacios culturales comisariados por ANMUAR."
      action={
        <button
          type="button"
          onClick={addSpace}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/25"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Espacio</span>
        </button>
      }
    >
      <div className="space-y-3">
        {spaces.map((sp, idx) => {
          const isOpen = openId === sp.id;
          return (
            <div
              key={sp.id}
              className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#060911]"
            >
              <div className="flex items-center justify-between px-4 py-3">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : sp.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="font-mono text-xs text-fuchsia-400">
                    {sp.code}
                  </span>
                  <span className="truncate text-sm font-medium text-white">
                    {sp.title}
                  </span>
                  <span className="hidden font-mono text-xs text-slate-500 sm:inline">
                    {sp.location} · {sp.year}
                  </span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChange(spaces.filter((_, i) => i !== idx))}
                    className="rounded-lg p-1.5 text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : sp.id)}
                    className="p-1.5 text-slate-400"
                  >
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="space-y-4 border-t border-white/[0.08] p-4 sm:p-5">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <CmsInput
                      label="Código (SPC-XX)"
                      value={sp.code}
                      onChange={(v) => updateSpace(idx, { code: v })}
                    />
                    <CmsInput
                      label="Título (EN)"
                      value={sp.title}
                      onChange={(v) => updateSpace(idx, { title: v })}
                    />
                    <CmsInput
                      label="Título (ES)"
                      value={sp.titleEs || ""}
                      onChange={(v) => updateSpace(idx, { titleEs: v })}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <CmsInput
                      label="Venue / Lugar"
                      value={sp.venue}
                      onChange={(v) => updateSpace(idx, { venue: v })}
                    />
                    <CmsInput
                      label="Ciudad"
                      value={sp.location}
                      onChange={(v) => updateSpace(idx, { location: v })}
                    />
                    <CmsInput
                      label="Año"
                      value={sp.year}
                      onChange={(v) => updateSpace(idx, { year: v })}
                    />
                  </div>
                  <MediaUploadField
                    label="Fotografía del espacio"
                    value={sp.imageUrl}
                    onChange={(v) => updateSpace(idx, { imageUrl: v })}
                    folder="spaces"
                    accept="image/*"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsTextarea
                      label="Resumen (EN)"
                      value={sp.summary}
                      onChange={(v) => updateSpace(idx, { summary: v })}
                    />
                    <CmsTextarea
                      label="Resumen (ES)"
                      value={sp.summaryEs || ""}
                      onChange={(v) => updateSpace(idx, { summaryEs: v })}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsInput
                      label="Sistema Acústico"
                      value={sp.specs.acousticSystem}
                      onChange={(v) =>
                        updateSpace(idx, {
                          specs: { ...sp.specs, acousticSystem: v },
                        })
                      }
                    />
                    <CmsInput
                      label="Canales / Array"
                      value={sp.specs.channels}
                      onChange={(v) =>
                        updateSpace(idx, {
                          specs: { ...sp.specs, channels: v },
                        })
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </CmsCard>
  );
}

// ---------------------------------------------------------------------------
// 4. PARTNER LOGOS MARQUEE EDITOR
// ---------------------------------------------------------------------------
export function PartnerLogosEditor({
  logos,
  onChange,
}: {
  logos: PartnerLogoItem[];
  onChange: (next: PartnerLogoItem[]) => void;
}) {
  const addLogo = () => {
    onChange([
      ...logos,
      {
        id: `logo-${Date.now()}`,
        name: "Nuevo Partner",
        src: "/logos/nubel.svg",
        href: "https://",
        heightClass: "h-7 sm:h-10",
      },
    ]);
  };

  return (
    <CmsCard
      title="Selected Collaborations — Carrusel de Logos"
      subtitle="Logos monocromáticos en loop infinito con enlace oficial a cada espacio."
      action={
        <button
          type="button"
          onClick={addLogo}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/25"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Añadir Logo</span>
        </button>
      }
    >
      <div className="space-y-3">
        {logos.map((logo, idx) => (
          <div
            key={logo.id ?? `${logo.name}-${idx}`}
            className="grid gap-3 rounded-xl border border-white/[0.08] bg-[#060911] p-4 sm:grid-cols-12"
          >
            <div className="sm:col-span-3">
              <CmsInput
                label="Nombre"
                value={logo.name}
                onChange={(v) => {
                  const copy = logos.slice();
                  copy[idx] = { ...copy[idx], name: v };
                  onChange(copy);
                }}
              />
            </div>
            <div className="sm:col-span-4">
              <MediaUploadField
                label="Archivo Logo (PNG / SVG)"
                value={logo.src}
                onChange={(v) => {
                  const copy = logos.slice();
                  copy[idx] = { ...copy[idx], src: v };
                  onChange(copy);
                }}
                folder="logos"
                accept="image/*"
              />
            </div>
            <div className="sm:col-span-4">
              <CmsInput
                label="Web Oficial (Link)"
                value={logo.href}
                onChange={(v) => {
                  const copy = logos.slice();
                  copy[idx] = { ...copy[idx], href: v };
                  onChange(copy);
                }}
              />
            </div>
            <div className="flex items-end justify-end sm:col-span-1">
              <button
                type="button"
                onClick={() => onChange(logos.filter((_, i) => i !== idx))}
                className="rounded-lg p-2 text-slate-500 hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </CmsCard>
  );
}

// ---------------------------------------------------------------------------
// 5. UPCOMING EVENT DATES EDITOR
// ---------------------------------------------------------------------------
export function EventDatesEditor({
  dates,
  onChange,
}: {
  dates: EventDate[];
  onChange: (next: EventDate[]) => void;
}) {
  const addDate = () => {
    onChange([
      {
        id: `ev-${Date.now()}`,
        date: "2027 · 02 · 14",
        title: "ANMUAR Listening Session",
        venue: "Nubel, Museo Reina Sofía",
        city: "Madrid",
        kind: "listening",
        ticketUrl: "https://ra.co",
      },
      ...dates,
    ]);
  };

  return (
    <CmsCard
      title="Próximas Sesiones y Showcases"
      subtitle="Agenda de eventos mostrada al final de la sección #spaces."
      action={
        <button
          type="button"
          onClick={addDate}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/25"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nueva Fecha</span>
        </button>
      }
    >
      <div className="space-y-3">
        {dates.map((ev, idx) => (
          <div
            key={ev.id}
            className="grid gap-3 rounded-xl border border-white/[0.08] bg-[#060911] p-4 sm:grid-cols-12"
          >
            <div className="sm:col-span-2">
              <CmsInput
                label="Fecha"
                value={ev.date}
                onChange={(v) => {
                  const copy = dates.slice();
                  copy[idx] = { ...copy[idx], date: v };
                  onChange(copy);
                }}
              />
            </div>
            <div className="sm:col-span-3">
              <CmsInput
                label="Evento / Título"
                value={ev.title}
                onChange={(v) => {
                  const copy = dates.slice();
                  copy[idx] = { ...copy[idx], title: v };
                  onChange(copy);
                }}
              />
            </div>
            <div className="sm:col-span-3">
              <CmsInput
                label="Venue"
                value={ev.venue}
                onChange={(v) => {
                  const copy = dates.slice();
                  copy[idx] = { ...copy[idx], venue: v };
                  onChange(copy);
                }}
              />
            </div>
            <div className="sm:col-span-3">
              <CmsInput
                label="Link RA / Entradas"
                value={ev.ticketUrl}
                onChange={(v) => {
                  const copy = dates.slice();
                  copy[idx] = { ...copy[idx], ticketUrl: v };
                  onChange(copy);
                }}
              />
            </div>
            <div className="flex items-end justify-end sm:col-span-1">
              <button
                type="button"
                onClick={() => onChange(dates.filter((_, i) => i !== idx))}
                className="rounded-lg p-2 text-slate-500 hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </CmsCard>
  );
}

// ---------------------------------------------------------------------------
// 6. STUDIO PROJECTS EDITOR
// ---------------------------------------------------------------------------
export function StudioProjectsEditor({
  projects,
  onChange,
}: {
  projects: StudioProject[];
  onChange: (next: StudioProject[]) => void;
}) {
  const [openId, setOpenId] = useState(projects[0]?.id ?? "");

  const update = (idx: number, patch: Partial<StudioProject>) => {
    const copy = projects.slice();
    copy[idx] = { ...copy[idx], ...patch };
    onChange(copy);
  };

  return (
    <CmsCard
      title="Studio — Casos de Dirección Sonora (#studio)"
      subtitle="Proyectos de identidad auditiva, bandas sonoras y diseño espacial."
      action={
        <button
          type="button"
          onClick={() => {
            const id = `std-${Date.now().toString().slice(-4)}`;
            onChange([
              ...projects,
              {
                id,
                slug: id,
                code: `STD-0${projects.length + 1}`,
                title: "New Studio Project",
                titleEs: "Nuevo Proyecto Studio",
                client: "Client",
                discipline: "Sonic Identity",
                disciplineEs: "Identidad Sonora",
                year: String(new Date().getFullYear()),
                accentColor: "ochre",
                summary: "",
                summaryEs: "",
                processNotes: "",
                deliverables: ["Sonic Manual", "Spatial Stems"],
                imageUrl: "/artworks/studio-01.jpg",
              },
            ]);
            setOpenId(id);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/25"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Proyecto</span>
        </button>
      }
    >
      <div className="space-y-3">
        {projects.map((pr, idx) => {
          const isOpen = openId === pr.id;
          return (
            <div
              key={pr.id}
              className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#060911]"
            >
              <div className="flex items-center justify-between px-4 py-3">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : pr.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="font-mono text-xs text-amber-400">
                    {pr.code}
                  </span>
                  <span className="truncate text-sm font-medium text-white">
                    {pr.title}
                  </span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChange(projects.filter((_, i) => i !== idx))}
                    className="p-1.5 text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : pr.id)}
                    className="p-1.5 text-slate-400"
                  >
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              {isOpen && (
                <div className="space-y-4 border-t border-white/[0.08] p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsInput
                      label="Título (EN)"
                      value={pr.title}
                      onChange={(v) => update(idx, { title: v })}
                    />
                    <CmsInput
                      label="Título (ES)"
                      value={pr.titleEs || ""}
                      onChange={(v) => update(idx, { titleEs: v })}
                    />
                    <CmsInput
                      label="Disciplina (EN)"
                      value={pr.discipline}
                      onChange={(v) => update(idx, { discipline: v })}
                    />
                    <CmsInput
                      label="Disciplina (ES)"
                      value={pr.disciplineEs || ""}
                      onChange={(v) => update(idx, { disciplineEs: v })}
                    />
                  </div>
                  <MediaUploadField
                    label="Imagen del proyecto"
                    value={pr.imageUrl}
                    onChange={(v) => update(idx, { imageUrl: v })}
                    folder="studio"
                    accept="image/*"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsTextarea
                      label="Resumen (EN)"
                      value={pr.summary}
                      onChange={(v) => update(idx, { summary: v })}
                    />
                    <CmsTextarea
                      label="Resumen (ES)"
                      value={pr.summaryEs || ""}
                      onChange={(v) => update(idx, { summaryEs: v })}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </CmsCard>
  );
}

// ---------------------------------------------------------------------------
// 7. CARE GUIDES EDITOR
// ---------------------------------------------------------------------------
export function CareGuidesEditor({
  guides,
  onChange,
}: {
  guides: CareGuide[];
  onChange: (next: CareGuide[]) => void;
}) {
  const [openId, setOpenId] = useState(guides[0]?.id ?? "");

  const update = (idx: number, patch: Partial<CareGuide>) => {
    const copy = guides.slice();
    copy[idx] = { ...copy[idx], ...patch };
    onChange(copy);
  };

  return (
    <CmsCard
      title="Care — Guías de Vinilo, Escucha y Santuarios (#care)"
      subtitle="Guías desplegables editables en inglés y español."
    >
      <div className="space-y-3">
        {guides.map((g, idx) => {
          const isOpen = openId === g.id;
          return (
            <div
              key={g.id}
              className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#060911]"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : g.id)}
                className="flex w-full items-center justify-between px-4 py-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-emerald-400">
                    {g.code}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {g.title}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {isOpen && (
                <div className="space-y-4 border-t border-white/[0.08] p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsInput
                      label="Título (EN)"
                      value={g.title}
                      onChange={(v) => update(idx, { title: v })}
                    />
                    <CmsInput
                      label="Título (ES)"
                      value={g.titleEs || ""}
                      onChange={(v) => update(idx, { titleEs: v })}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsTextarea
                      label="Resumen (EN)"
                      value={g.summary}
                      onChange={(v) => update(idx, { summary: v })}
                    />
                    <CmsTextarea
                      label="Resumen (ES)"
                      value={g.summaryEs || ""}
                      onChange={(v) => update(idx, { summaryEs: v })}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </CmsCard>
  );
}

// ---------------------------------------------------------------------------
// 8. LIVE INBOX (MESSAGES & NEWSLETTER SUBSCRIBERS FROM SUPABASE)
// ---------------------------------------------------------------------------
export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  inquiry_type: string;
  message: string;
  created_at: string;
}

export interface InboxSubscriber {
  id: string;
  email: string;
  interest: string;
  locale: string;
  created_at: string;
}

export function InboxViewer({
  messages,
  subscribers,
}: {
  messages: InboxMessage[];
  subscribers: InboxSubscriber[];
}) {
  const [copied, setCopied] = useState(false);

  const copyEmails = () => {
    const list = Array.from(new Set(subscribers.map((s) => s.email))).join(", ");
    navigator.clipboard.writeText(list).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <CmsCard
        title={`Mensajes de #contact (${messages.length})`}
        subtitle="Solicitudes de booking, prensa, Spaces, Studio y demos recibidas desde la web."
      >
        {messages.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500">
            Todavía no hay mensajes registrados en Supabase.
          </p>
        ) : (
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className="rounded-lg border border-white/[0.08] bg-[#060911] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#38BDF8]/15 px-2 py-0.5 font-mono text-[10px] uppercase text-[#38BDF8]">
                      {m.inquiry_type}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {m.subject}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">
                    {new Date(m.created_at).toLocaleString("es-ES")}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {m.name} ·{" "}
                  <a
                    href={`mailto:${m.email}`}
                    className="text-[#38BDF8] hover:underline"
                  >
                    {m.email}
                  </a>
                </p>
                <p className="mt-2.5 whitespace-pre-wrap text-sm text-slate-300">
                  {m.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </CmsCard>

      <CmsCard
        title={`Lista Privada y Alertas (${subscribers.length})`}
        subtitle="Suscriptores captados en la Private Release List y avisos de repress."
        action={
          subscribers.length > 0 ? (
            <button
              type="button"
              onClick={copyEmails}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-200 hover:border-[#38BDF8]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? "Emails copiados" : "Copiar todos los emails"}</span>
            </button>
          ) : undefined
        }
      >
        {subscribers.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500">
            Todavía no hay suscriptores registrados.
          </p>
        ) : (
          <div className="divide-y divide-white/[0.06] rounded-lg border border-white/[0.08] bg-[#060911]">
            {subscribers.map((s) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
              >
                <span className="font-medium text-slate-200">{s.email}</span>
                <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500">
                  <span className="text-emerald-400">{s.interest}</span>
                  <span>{s.locale.toUpperCase()}</span>
                  <span>{new Date(s.created_at).toLocaleDateString("es-ES")}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CmsCard>
    </div>
  );
}
