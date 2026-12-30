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
import { ACCENT_DOT_CLASS } from "@/lib/accents";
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

const ADD_BTN_CLASS =
  "inline-flex items-center gap-1.5 border border-[var(--line-on-dark-strong)] bg-[#0A0A0A] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]";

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
    const num = String(records.length + 1).padStart(3, "0");
    const id = `anmuar${num}-${Date.now().toString().slice(-3)}`;
    const next: VinylRecord = {
      id,
      slug: id,
      catalogNumber: `ANMUAR${num}`,
      sku: `ANMUAR${num}`,
      purchaseMode: "external_digital",
      title: "New Release",
      artist: "Artist Name",
      format: "digital",
      formatLabel: "Digital",
      formatLabelEs: "Digital",
      releaseDate: new Date().toISOString().slice(0, 10),
      year: new Date().getFullYear(),
      coverUrl: "/artworks/anmuar3.jpg",
      accentColor: "cobalt",
      description: "",
      descriptionEs: "",
      pressingDetails: "",
      pressingDetailsEs: "",
      smartLinkUrl: "https://go.protonradio.com/r/",
      bandcampUrl: "",
      beatportUrl: "",
      spotifyUrl: "",
      soundcloudUrl: "https://soundcloud.com/anmuar-records",
      tracklist: [
        {
          id: `${id}-1`,
          position: "1",
          title: "Track One",
          duration: "06:00",
          durationSec: 360,
          previewUrl: "/audio/anm-052-a1.wav",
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
    onChange(records.filter((_, i) => i !== idx));
  };

  return (
    <CmsCard
      title="Catálogo de Lanzamientos (#records)"
      subtitle="Edita portadas, enlaces de Bandcamp/Beatport/Spotify, audios de preescucha y textos en inglés y español."
      dotClass="bg-[var(--accent-cobalt)]"
      action={
        <button type="button" onClick={addRecord} className={ADD_BTN_CLASS}>
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Lanzamiento</span>
        </button>
      }
    >
      <div className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A]">
        {records.map((rec, idx) => {
          const isOpen = openId === rec.id;
          return (
            <div key={rec.id}>
              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : rec.id)}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rec.coverUrl || "/artworks/anmuar3.jpg"}
                    alt=""
                    className="h-10 w-10 shrink-0 border border-[var(--line-on-dark)] bg-white object-contain p-0.5"
                  />
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 truncate text-sm font-normal text-[var(--ink-on-dark)]">
                      <span
                        className={`status-dot ${ACCENT_DOT_CLASS[rec.accentColor]}`}
                      />
                      <span className="font-mono text-xs text-[var(--ink-on-dark-muted)]">
                        {rec.catalogNumber}
                      </span>
                      <span className="truncate">
                        {rec.artist} — {rec.title}
                      </span>
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-on-dark-faint)]">
                      {rec.purchaseMode === "external_digital"
                        ? "Digital (Bandcamp / Beatport)"
                        : rec.purchaseMode === "direct_vinyl"
                        ? "Vinilo Directo (Stripe)"
                        : "Híbrido (Digital + Vinilo)"}{" "}
                      · {rec.tracklist.length} tracks
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => removeRecord(idx)}
                    title="Eliminar"
                    className="p-2 text-[var(--ink-on-dark-faint)] transition hover:text-[var(--accent-crimson)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : rec.id)}
                    className="p-2 text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)]"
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
                <div className="space-y-5 border-t border-[var(--line-on-dark)] bg-[#0C0C0C] p-4 sm:p-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <CmsInput
                      label="Referencia (ANMUAR005)"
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
                    <CmsInput
                      label="Fecha de lanzamiento"
                      value={rec.releaseDate}
                      onChange={(v) => updateRec(idx, { releaseDate: v })}
                      placeholder="18.12.2026"
                    />
                    <CmsInput
                      label="Formato (EP / Single)"
                      value={rec.formatLabel}
                      onChange={(v) => updateRec(idx, { formatLabel: v })}
                      placeholder="EP"
                    />
                    <CmsInput
                      label="Artista Visual (Opcional)"
                      value={rec.visualArtist || ""}
                      onChange={(v) => updateRec(idx, { visualArtist: v })}
                      placeholder="Janne Ratia"
                    />
                  </div>

                  <CmsInput
                    label="Smart Link Proton (Opcional — si lo rellenas sustituye los 3 links directos)"
                    value={rec.smartLinkUrl || ""}
                    onChange={(v) => updateRec(idx, { smartLinkUrl: v })}
                    placeholder="https://go.protonradio.com/r/..."
                    helper="Déjalo vacío para mostrar Beatport ↗, Bandcamp ↗ y Spotify ↗ directamente."
                  />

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
                  <div className="border border-[var(--line-on-dark)] bg-[#0A0A0A] p-4">
                    <p className="mb-3.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark)]">
                      <span className="status-dot bg-[var(--accent-emerald)]" />
                      <span>Tiendas Digitales (deja vacío las que no uses)</span>
                    </p>
                    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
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
                  <div className="border border-[var(--line-on-dark)] bg-[#0A0A0A] p-4">
                    <div className="mb-3.5 flex items-center justify-between">
                      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark)]">
                        <span className="status-dot bg-[var(--accent-cobalt)]" />
                        <span>Tracklist y Preescuchas (MP3 / WAV)</span>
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
                        className="border-b border-[var(--accent-cobalt)] pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:opacity-75"
                      >
                        + Añadir track
                      </button>
                    </div>
                    <div className="space-y-3">
                      {rec.tracklist.map((tr, tIdx) => (
                        <div
                          key={tr.id}
                          className="grid gap-3 border border-[var(--line-on-dark)] bg-[#0E0E0E] p-3 sm:grid-cols-12"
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
                              className="p-2 text-[var(--ink-on-dark-faint)] hover:text-[var(--accent-crimson)]"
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
      dotClass="bg-[var(--accent-emerald)]"
      action={
        <button type="button" onClick={addItem} className={ADD_BTN_CLASS}>
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Mix / Set</span>
        </button>
      }
    >
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="space-y-3 border border-[var(--line-on-dark)] bg-[#0A0A0A] p-4"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line-on-dark)] pb-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                0{idx + 1} · {item.series || "SOUNDCLOUD"}
              </span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-[var(--ink-on-dark-faint)] hover:text-[var(--accent-crimson)]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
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
      dotClass="bg-[var(--accent-magenta)]"
      action={
        <button type="button" onClick={addSpace} className={ADD_BTN_CLASS}>
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Espacio</span>
        </button>
      }
    >
      <div className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A]">
        {spaces.map((sp, idx) => {
          const isOpen = openId === sp.id;
          return (
            <div key={sp.id}>
              <div className="flex items-center justify-between px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : sp.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="truncate text-sm font-normal text-[var(--ink-on-dark)]">
                    {sp.title}
                  </span>
                  <span className="hidden text-xs text-[var(--ink-on-dark-faint)] sm:inline">
                    {sp.location}
                  </span>
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onChange(spaces.filter((_, i) => i !== idx))}
                    className="p-1.5 text-[var(--ink-on-dark-faint)] hover:text-[var(--accent-crimson)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : sp.id)}
                    className="p-1.5 text-[var(--ink-on-dark-muted)]"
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
                <div className="space-y-4 border-t border-[var(--line-on-dark)] bg-[#0C0C0C] p-4 sm:p-6">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <CmsInput
                      label="Nombre del establecimiento (EN)"
                      value={sp.title}
                      onChange={(v) => updateSpace(idx, { title: v })}
                    />
                    <CmsInput
                      label="Nombre del establecimiento (ES)"
                      value={sp.titleEs || ""}
                      onChange={(v) => updateSpace(idx, { titleEs: v })}
                    />
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <CmsInput
                      label="Ciudad y País (EN)"
                      value={sp.location}
                      onChange={(v) => updateSpace(idx, { location: v })}
                      placeholder="Madrid, Spain"
                    />
                    <CmsInput
                      label="Ciudad y País (ES)"
                      value={sp.locationEs || ""}
                      onChange={(v) => updateSpace(idx, { locationEs: v })}
                      placeholder="Madrid, España"
                    />
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <MediaUploadField
                      label="Fotografía del establecimiento"
                      value={sp.imageUrl}
                      onChange={(v) => updateSpace(idx, { imageUrl: v })}
                      folder="spaces"
                      accept="image/*"
                    />
                    <MediaUploadField
                      label="Vídeo del establecimiento (Opcional MP4)"
                      value={sp.videoUrl || ""}
                      onChange={(v) => updateSpace(idx, { videoUrl: v })}
                      folder="spaces"
                      accept="video/mp4,video/webm"
                      kind="video"
                    />
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <CmsInput
                        label="URL de SoundCloud (Sesión / Mix / Playlist)"
                        value={sp.soundcloudUrl || ""}
                        onChange={(v) => updateSpace(idx, { soundcloudUrl: v })}
                        placeholder="https://soundcloud.com/anmuar-records/..."
                        helper="Se reproduce en el reproductor integrado estilo Marginalia sin alojar audio. Déjalo vacío para ocultarlo."
                      />
                    </div>
                    <CmsInput
                      label="Duración (Opcional)"
                      value={sp.sessionDuration || ""}
                      onChange={(v) => updateSpace(idx, { sessionDuration: v })}
                      placeholder="1h 02m"
                    />
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <CmsTextarea
                      label="Descripción del lugar (EN)"
                      value={sp.summary}
                      onChange={(v) => updateSpace(idx, { summary: v })}
                    />
                    <CmsTextarea
                      label="Descripción del lugar (ES)"
                      value={sp.summaryEs || ""}
                      onChange={(v) => updateSpace(idx, { summaryEs: v })}
                    />
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <CmsTextarea
                      label="Ambiente / Selección musical (EN)"
                      value={sp.curatorialNotes}
                      onChange={(v) => updateSpace(idx, { curatorialNotes: v })}
                    />
                    <CmsTextarea
                      label="Ambiente / Selección musical (ES)"
                      value={sp.curatorialNotesEs || ""}
                      onChange={(v) =>
                        updateSpace(idx, { curatorialNotesEs: v })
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
      dotClass="bg-[var(--accent-magenta)]"
      action={
        <button type="button" onClick={addLogo} className={ADD_BTN_CLASS}>
          <Plus className="h-3.5 w-3.5" />
          <span>Añadir Logo</span>
        </button>
      }
    >
      <div className="space-y-3">
        {logos.map((logo, idx) => (
          <div
            key={logo.id ?? `${logo.name}-${idx}`}
            className="grid gap-3 border border-[var(--line-on-dark)] bg-[#0A0A0A] p-4 sm:grid-cols-12"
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
                className="p-2 text-[var(--ink-on-dark-faint)] hover:text-[var(--accent-crimson)]"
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
      dotClass="bg-[var(--accent-crimson)]"
      action={
        <button type="button" onClick={addDate} className={ADD_BTN_CLASS}>
          <Plus className="h-3.5 w-3.5" />
          <span>Nueva Fecha</span>
        </button>
      }
    >
      <div className="space-y-3">
        {dates.map((ev, idx) => (
          <div
            key={ev.id}
            className="grid gap-3 border border-[var(--line-on-dark)] bg-[#0A0A0A] p-4 sm:grid-cols-12"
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
                className="p-2 text-[var(--ink-on-dark-faint)] hover:text-[var(--accent-crimson)]"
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
      dotClass="bg-[var(--accent-ochre)]"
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
          className={ADD_BTN_CLASS}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Proyecto</span>
        </button>
      }
    >
      <div className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A]">
        {projects.map((pr, idx) => {
          const isOpen = openId === pr.id;
          return (
            <div key={pr.id}>
              <div className="flex items-center justify-between px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : pr.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span
                    className={`status-dot ${ACCENT_DOT_CLASS[pr.accentColor]}`}
                  />
                  <span className="font-mono text-xs text-[var(--ink-on-dark-muted)]">
                    {pr.code}
                  </span>
                  <span className="truncate text-sm font-normal text-[var(--ink-on-dark)]">
                    {pr.title}
                  </span>
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onChange(projects.filter((_, i) => i !== idx))}
                    className="p-1.5 text-[var(--ink-on-dark-faint)] hover:text-[var(--accent-crimson)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : pr.id)}
                    className="p-1.5 text-[var(--ink-on-dark-muted)]"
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
                <div className="space-y-4 border-t border-[var(--line-on-dark)] bg-[#0C0C0C] p-4 sm:p-6">
                  <div className="grid gap-3.5 sm:grid-cols-2">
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
                  <div className="grid gap-3.5 sm:grid-cols-2">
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
      dotClass="bg-[var(--accent-emerald)]"
    >
      <div className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A]">
        {guides.map((g, idx) => {
          const isOpen = openId === g.id;
          return (
            <div key={g.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : g.id)}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`status-dot ${ACCENT_DOT_CLASS[g.accentColor]}`}
                  />
                  <span className="font-mono text-xs text-[var(--ink-on-dark-muted)]">
                    {g.code}
                  </span>
                  <span className="text-sm font-normal text-[var(--ink-on-dark)]">
                    {g.title}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-[var(--ink-on-dark-muted)]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[var(--ink-on-dark-muted)]" />
                )}
              </button>
              {isOpen && (
                <div className="space-y-4 border-t border-[var(--line-on-dark)] bg-[#0C0C0C] p-4 sm:p-6">
                  <div className="grid gap-3.5 sm:grid-cols-2">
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
                  <div className="grid gap-3.5 sm:grid-cols-2">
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
        dotClass="bg-[var(--accent-crimson)]"
      >
        {messages.length === 0 ? (
          <p className="py-8 text-center font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
            Todavía no hay mensajes registrados en Supabase.
          </p>
        ) : (
          <div className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A]">
            {messages.map((m) => (
              <div key={m.id} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="border border-[var(--line-on-dark-strong)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-on-dark)]">
                      {m.inquiry_type}
                    </span>
                    <span className="text-sm font-medium text-[var(--ink-on-dark)]">
                      {m.subject}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--ink-on-dark-faint)]">
                    {new Date(m.created_at).toLocaleString("es-ES")}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-[var(--ink-on-dark-muted)]">
                  {m.name} ·{" "}
                  <a
                    href={`mailto:${m.email}`}
                    className="border-b border-[var(--accent-cobalt)] text-[var(--ink-on-dark)] hover:opacity-80"
                  >
                    {m.email}
                  </a>
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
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
        dotClass="bg-[var(--accent-ochre)]"
        action={
          subscribers.length > 0 ? (
            <button type="button" onClick={copyEmails} className={ADD_BTN_CLASS}>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? "Emails copiados" : "Copiar emails"}</span>
            </button>
          ) : undefined
        }
      >
        {subscribers.length === 0 ? (
          <p className="py-8 text-center font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
            Todavía no hay suscriptores registrados.
          </p>
        ) : (
          <div className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A]">
            {subscribers.map((s) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
              >
                <span className="text-[var(--ink-on-dark)]">{s.email}</span>
                <div className="flex items-center gap-4 font-mono text-[11px] text-[var(--ink-on-dark-faint)]">
                  <span className="flex items-center gap-1.5 text-[var(--ink-on-dark-muted)]">
                    <span className="status-dot bg-[var(--accent-emerald)]" />
                    <span>{s.interest}</span>
                  </span>
                  <span>{s.locale.toUpperCase()}</span>
                  <span>
                    {new Date(s.created_at).toLocaleDateString("es-ES")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CmsCard>
    </div>
  );
}
