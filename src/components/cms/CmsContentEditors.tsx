"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Plus,
  Trash2,
} from "lucide-react";
import type {
  CareGuide,
  EventDate,
  PartnerLogoItem,
  SpaceProject,
  StudioProject,
  VinylRecord,
} from "@/types/anmuar";
import {
  CmsCard,
  CmsInput,
  CmsTextarea,
  MediaUploadField,
} from "./CmsPrimitives";

const ADD_BTN_CLASS =
  "inline-flex items-center gap-1.5 border border-[var(--line-on-dark-strong)] bg-[#0A0A0A] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]";

function moveItem<T>(list: T[], fromIdx: number, delta: -1 | 1): T[] {
  const toIdx = fromIdx + delta;
  if (toIdx < 0 || toIdx >= list.length) return list;
  const copy = list.slice();
  const [moved] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, moved);
  return copy;
}

function ReorderControls({
  index,
  total,
  onMove,
}: {
  index: number;
  total: number;
  onMove: (delta: -1 | 1) => void;
}) {
  return (
    <div className="flex items-center gap-0.5">
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(-1)}
        title="Subir"
        aria-label="Subir posición"
        className="p-1.5 text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] disabled:opacity-25"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        disabled={index === total - 1}
        onClick={() => onMove(1)}
        title="Bajar"
        aria-label="Bajar posición"
        className="p-1.5 text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] disabled:opacity-25"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1. RECORDS CATALOGUE EDITOR (CLEAN & REORDERABLE)
// ---------------------------------------------------------------------------
export function RecordsEditor({
  records,
  onChange,
}: {
  records: VinylRecord[];
  onChange: (next: VinylRecord[]) => void;
}) {
  const [openId, setOpenId] = useState<string>(records[0]?.id ?? "");

  const syncOrder = (list: VinylRecord[]) =>
    list.map((rec, i) => ({ ...rec, order: i + 1 }));

  const updateRec = (idx: number, patch: Partial<VinylRecord>) => {
    const copy = records.slice();
    copy[idx] = { ...copy[idx], ...patch };
    onChange(syncOrder(copy));
  };

  const addRecord = () => {
    const num = String(records.length + 1).padStart(3, "0");
    const id = `anmuar${num}-${Date.now().toString().slice(-3)}`;
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();

    const next: VinylRecord = {
      id,
      slug: id,
      catalogNumber: `ANMUAR${num}`,
      sku: `ANMUAR${num}`,
      purchaseMode: "external_digital",
      title: "New Release",
      artist: "Artist Name",
      format: "digital",
      formatLabel: "EP",
      formatLabelEs: "EP",
      visualArtist: "",
      releaseDate: `${dd}.${mm}.${yyyy}`,
      year: yyyy,
      coverUrl: "/artworks/anmuar1.jpg",
      accentColor: "cobalt",
      description: "",
      descriptionEs: "",
      pressingDetails: "",
      smartLinkUrl: "",
      beatportUrl: "",
      bandcampUrl: "",
      spotifyUrl: "",
      tracklist: [],
      order: 1,
      inventory: {
        inventoryId: id,
        priceCents: 1200,
        currency: "EUR",
        stockQty: 999,
        reservedQty: 0,
        status: "in_stock",
      },
    };
    onChange(syncOrder([next, ...records]));
    setOpenId(id);
  };

  const removeRecord = (idx: number) => {
    onChange(syncOrder(records.filter((_, i) => i !== idx)));
  };

  return (
    <CmsCard
      title="Catálogo de Lanzamientos (#records)"
      subtitle="Añade, edita o reordena (↑ / ↓) las referencias oficiales del sello con sus portadas, liner notes y enlaces."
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
                    src={rec.coverUrl || "/artworks/anmuar1.jpg"}
                    alt=""
                    className="h-10 w-10 shrink-0 border border-[var(--line-on-dark)] bg-white object-contain p-0.5"
                  />
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 truncate text-sm font-normal text-[var(--ink-on-dark)]">
                      <span className="font-mono text-xs text-[var(--ink-on-dark-muted)]">
                        {rec.catalogNumber}
                      </span>
                      <span className="truncate">
                        {rec.artist} — {rec.title}
                      </span>
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-on-dark-faint)]">
                      {[rec.formatLabel, rec.releaseDate, rec.visualArtist]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-1">
                  <ReorderControls
                    index={idx}
                    total={records.length}
                    onMove={(delta) =>
                      onChange(syncOrder(moveItem(records, idx, delta)))
                    }
                  />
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
                      onChange={(v) =>
                        updateRec(idx, { formatLabel: v, formatLabelEs: v })
                      }
                      placeholder="EP"
                    />
                    <CmsInput
                      label="Artista Visual (Opcional)"
                      value={rec.visualArtist || ""}
                      onChange={(v) => updateRec(idx, { visualArtist: v })}
                      placeholder="Janne Ratia"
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
                    <CmsTextarea
                      label="Liner Notes (Inglés — Principal)"
                      rows={6}
                      value={rec.description}
                      onChange={(v) => updateRec(idx, { description: v })}
                    />
                    <CmsTextarea
                      label="Liner Notes (Español)"
                      rows={6}
                      value={rec.descriptionEs || ""}
                      onChange={(v) => updateRec(idx, { descriptionEs: v })}
                    />
                  </div>

                  {/* Listen / Buy Links */}
                  <div className="space-y-4 border border-[var(--line-on-dark)] bg-[#0A0A0A] p-4">
                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark)]">
                      <span className="status-dot bg-[var(--accent-emerald)]" />
                      <span>Listen / Buy</span>
                    </p>

                    <div className="grid gap-3.5 sm:grid-cols-3">
                      <CmsInput
                        label="Beatport URL"
                        value={rec.beatportUrl || ""}
                        onChange={(v) => updateRec(idx, { beatportUrl: v })}
                        placeholder="https://www.beatport.com/..."
                      />
                      <CmsInput
                        label="Bandcamp URL"
                        value={rec.bandcampUrl || ""}
                        onChange={(v) => updateRec(idx, { bandcampUrl: v })}
                        placeholder="https://anmuar-records.bandcamp.com/..."
                      />
                      <CmsInput
                        label="Spotify URL"
                        value={rec.spotifyUrl || ""}
                        onChange={(v) => updateRec(idx, { spotifyUrl: v })}
                        placeholder="https://open.spotify.com/..."
                      />
                    </div>

                    <CmsInput
                      label="Smart Link Proton (Opcional — sustituye los 3 enlaces por un único botón Listen & Buy)"
                      value={rec.smartLinkUrl || ""}
                      onChange={(v) => updateRec(idx, { smartLinkUrl: v })}
                      placeholder="https://go.protonradio.com/r/..."
                      helper="Déjalo vacío para mostrar Beatport ↗, Bandcamp ↗ y Spotify ↗ directamente."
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
// 2. SPACES EDITOR (CLEAN, SOUNDCLOUD-POWERED & REORDERABLE)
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
      code: "",
      title: "New Space",
      titleEs: "Nuevo Espacio",
      venue: "New Space",
      location: "Madrid, Spain",
      locationEs: "Madrid, España",
      year: String(new Date().getFullYear()),
      typology: "",
      accentColor: "magenta",
      summary: "",
      summaryEs: "",
      curatorialNotes: "",
      curatorialNotesEs: "",
      imageUrl: "/artworks/space-01.jpg",
      soundcloudUrl: "https://soundcloud.com/anmuar-records",
      sessionDuration: "",
      specs: {
        acousticSystem: "",
        channels: "",
        programCycle: "",
        surfaceArea: "",
      },
    };
    onChange([...spaces, next]);
    setOpenId(id);
  };

  return (
    <CmsCard
      title="Establecimientos y Sesiones (#space)"
      subtitle="Añade, edita o reordena (↑ / ↓) los espacios de Music for Spaces con su enlace de SoundCloud."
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
              <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : sp.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="w-5 shrink-0 font-mono text-xs text-[var(--ink-on-dark-faint)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sp.imageUrl || "/artworks/space-01.jpg"}
                    alt=""
                    className="h-9 w-9 shrink-0 object-cover"
                  />
                  <span className="truncate text-sm font-normal text-[var(--ink-on-dark)]">
                    {sp.title}
                  </span>
                  <span className="hidden text-xs text-[var(--ink-on-dark-faint)] sm:inline">
                    {sp.location}
                  </span>
                </button>

                <div className="flex items-center gap-1">
                  <ReorderControls
                    index={idx}
                    total={spaces.length}
                    onMove={(delta) => onChange(moveItem(spaces, idx, delta))}
                  />
                  <button
                    type="button"
                    onClick={() => onChange(spaces.filter((_, i) => i !== idx))}
                    title="Eliminar"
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
                      onChange={(v) => updateSpace(idx, { title: v, venue: v })}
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
                        onChange={(v) =>
                          updateSpace(idx, { soundcloudUrl: v })
                        }
                        placeholder="https://soundcloud.com/anmuar-records/..."
                        helper="Se reproduce en el reproductor integrado estilo Marginalia sin alojar audio. Déjalo vacío para ocultarlo."
                      />
                    </div>
                    <CmsInput
                      label="Duración (Opcional)"
                      value={sp.sessionDuration || ""}
                      onChange={(v) =>
                        updateSpace(idx, { sessionDuration: v })
                      }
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
                      onChange={(v) =>
                        updateSpace(idx, { curatorialNotes: v })
                      }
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
// 3. PARTNER LOGOS MARQUEE EDITOR (REORDERABLE)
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
        heightClass: "h-6 sm:h-8",
      },
    ]);
  };

  return (
    <CmsCard
      title="Selected Collaborations — Carrusel de Logos"
      subtitle="Añade, edita o reordena (↑ / ↓) los logotipos monocromos del cierre de Space."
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
            <div className="sm:col-span-3">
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
            <div className="flex items-end justify-end gap-1 sm:col-span-2">
              <ReorderControls
                index={idx}
                total={logos.length}
                onMove={(delta) => onChange(moveItem(logos, idx, delta))}
              />
              <button
                type="button"
                onClick={() => onChange(logos.filter((_, i) => i !== idx))}
                title="Eliminar"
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
// 4. UPCOMING EVENT DATES EDITOR (ONLY SHOWN WHEN ENABLED FOR FUTURE USE)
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
      subtitle="Agenda de eventos mostrada al final de Space cuando activas el módulo."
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
// 5. FUTURE STUDIO PROJECTS & CARE INITIATIVES EDITORS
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
      title="Studio — Proyectos Reales"
      subtitle="Se muestran en la web únicamente cuando activas 'Mostrar proyectos adicionales en Studio'."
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
                code: "",
                title: "New Studio Project",
                titleEs: "Nuevo Proyecto Studio",
                client: "",
                discipline: "",
                year: String(new Date().getFullYear()),
                accentColor: "ochre",
                summary: "",
                summaryEs: "",
                processNotes: "",
                deliverables: [],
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
                  <span className="truncate text-sm font-normal text-[var(--ink-on-dark)]">
                    {pr.title}
                  </span>
                </button>
                <div className="flex items-center gap-1">
                  <ReorderControls
                    index={idx}
                    total={projects.length}
                    onMove={(delta) => onChange(moveItem(projects, idx, delta))}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange(projects.filter((_, i) => i !== idx))
                    }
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
      title="Care — Iniciativas Solidarias y Colaboraciones"
      subtitle="Se muestran únicamente cuando activas 'Mostrar proyectos / iniciativas en Care'."
      dotClass="bg-[var(--accent-emerald)]"
      action={
        <button
          type="button"
          onClick={() => {
            const id = `care-${Date.now().toString().slice(-4)}`;
            onChange([
              ...guides,
              {
                id,
                slug: id,
                code: "",
                category: "anmuar-care",
                categoryLabel: "ANMUAR Care",
                title: "New Initiative",
                titleEs: "Nueva Iniciativa",
                readingTime: "",
                accentColor: "emerald",
                summary: "",
                summaryEs: "",
                principles: [],
                protocol: [],
              },
            ]);
            setOpenId(id);
          }}
          className={ADD_BTN_CLASS}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nueva Iniciativa</span>
        </button>
      }
    >
      <div className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A]">
        {guides.map((g, idx) => {
          const isOpen = openId === g.id;
          return (
            <div key={g.id}>
              <div className="flex items-center justify-between px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : g.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="truncate text-sm font-normal text-[var(--ink-on-dark)]">
                    {g.title}
                  </span>
                </button>
                <div className="flex items-center gap-1">
                  <ReorderControls
                    index={idx}
                    total={guides.length}
                    onMove={(delta) => onChange(moveItem(guides, idx, delta))}
                  />
                  <button
                    type="button"
                    onClick={() => onChange(guides.filter((_, i) => i !== idx))}
                    className="p-1.5 text-[var(--ink-on-dark-faint)] hover:text-[var(--accent-crimson)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : g.id)}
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
                      label="Descripción (EN)"
                      value={g.summary}
                      onChange={(v) => update(idx, { summary: v })}
                    />
                    <CmsTextarea
                      label="Descripción (ES)"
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
// 6. LIVE INBOX (MESSAGES & NEWSLETTER SUBSCRIBERS FROM SUPABASE)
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
    const list = Array.from(new Set(subscribers.map((s) => s.email))).join(
      ", "
    );
    navigator.clipboard.writeText(list).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <CmsCard
        title={`Mensajes de #contact (${messages.length})`}
        subtitle="Consultas recibidas desde el formulario de la web."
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
                  <span className="text-sm font-medium text-[var(--ink-on-dark)]">
                    {m.name}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-on-dark-faint)]">
                    {new Date(m.created_at).toLocaleString("es-ES")}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[var(--ink-on-dark-muted)]">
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
        title={`News & Releases (${subscribers.length})`}
        subtitle="Correos suscritos desde la sección Records."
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
