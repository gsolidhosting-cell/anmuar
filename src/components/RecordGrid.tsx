"use client";

import React, { useMemo, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { InventoryStatus, RecordFormat, VinylRecord } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { getStatusMeta } from "@/lib/accents";
import { formatPrice } from "@/lib/format";
import { ES_RECORD_COPY } from "@/lib/i18n";

interface RecordGridProps {
  records: VinylRecord[];
  enableDirectStore?: boolean;
}

export function RecordGrid({ records, enableDirectStore = false }: RecordGridProps) {
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const { addRecord, openRecordDrawer } = useCart();
  const { locale, t } = useLocale();

  const [formatFilter, setFormatFilter] = useState<"all" | RecordFormat>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | InventoryStatus>("all");

  const hasAnyDirectSale = useMemo(
    () =>
      enableDirectStore ||
      records.some(
        (rec) => rec.purchaseMode === "direct_vinyl" || rec.purchaseMode === "both"
      ),
    [records, enableDirectStore]
  );

  const availableFormats = useMemo(() => {
    const present = new Set(records.map((r) => r.format));
    const all: Array<{ value: "all" | RecordFormat; label: string }> = [
      { value: "all", label: t.records.filterAll },
      { value: "LP", label: "LP" },
      { value: '12"', label: '12"' },
      { value: "limited", label: t.records.filterLimited },
      { value: "digital", label: t.records.filterDigital },
    ];
    return all.filter((f) => f.value === "all" || present.has(f.value));
  }, [records, t.records.filterAll, t.records.filterLimited, t.records.filterDigital]);

  const statusFilters: Array<{ value: "all" | InventoryStatus; label: string; dot?: string }> = [
    { value: "all", label: t.records.statusAll },
    { value: "in_stock", label: t.records.statusInStock, dot: "bg-[var(--accent-emerald)]" },
    { value: "preorder", label: t.records.statusPreorder, dot: "bg-[var(--accent-ochre)]" },
    { value: "sold_out", label: t.records.statusSoldOut, dot: "bg-[var(--accent-crimson)]" },
  ];

  const filtered = useMemo(() => {
    return records.filter((rec) => {
      if (formatFilter !== "all" && rec.format !== formatFilter) return false;
      if (hasAnyDirectSale && statusFilter !== "all" && rec.inventory.status !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [records, formatFilter, statusFilter, hasAnyDirectSale]);

  const handlePlayRelease = (e: React.MouseEvent, record: VinylRecord) => {
    e.stopPropagation();
    if (record.tracklist.length === 0) return;
    const queue = record.tracklist.map((t) => ({
      id: t.id,
      sourceType: "direct" as const,
      title: `${t.position} — ${t.title}`,
      artist: record.artist,
      catalogRef: record.catalogNumber,
      artworkUrl: record.coverUrl,
      accentColor: record.accentColor,
      durationSec: t.durationSec,
      srcUrl: t.previewUrl,
    }));
    playTrack(queue[0], queue);
  };

  return (
    <div>
      {/* Minimalist Plain-Text Filter Strip */}
      {(availableFormats.length > 2 || hasAnyDirectSale) && (
        <div className="mb-12 flex flex-col gap-4 border-b border-[var(--line-on-light)] pb-5 lg:flex-row lg:items-center lg:justify-between">
          {availableFormats.length > 2 && (
            <div className="flex flex-wrap items-center gap-6">
              {availableFormats.map((f) => {
                const active = formatFilter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setFormatFilter(f.value)}
                    className={`border-b pb-1 font-mono text-xs uppercase tracking-[0.18em] transition ${
                      active
                        ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                        : "border-transparent text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          )}

          {hasAnyDirectSale && (
            <div className="flex flex-wrap items-center gap-5">
              {statusFilters.map((s) => {
                const active = statusFilter === s.value;
                return (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setStatusFilter(s.value)}
                    className={`inline-flex items-center gap-1.5 border-b pb-1 font-mono text-xs uppercase tracking-[0.16em] transition ${
                      active
                        ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                        : "border-transparent text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
                    }`}
                  >
                    {s.dot && <span className={`status-dot ${s.dot}`} />}
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Borderless Gallery Catalogue Grid */}
      {filtered.length === 0 ? (
        <div className="border-y border-[var(--line-on-light)] py-16 text-center font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-light-muted)]">
          {t.records.emptyFilter}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((record) => {
            const statusMeta = getStatusMeta(record.inventory.status);
            const availableQty = Math.max(
              0,
              record.inventory.stockQty - record.inventory.reservedQty
            );
            const isDirectSale =
              record.purchaseMode === "direct_vinyl" ||
              record.purchaseMode === "both" ||
              enableDirectStore;
            const isSoldOut = record.inventory.status === "sold_out" || availableQty === 0;
            const isCurrentRecordPlaying =
              isPlaying && currentTrack?.catalogRef === record.catalogNumber;
            const formatLabel =
              locale === "es"
                ? record.formatLabelEs ||
                  ES_RECORD_COPY[record.id]?.formatLabel ||
                  record.formatLabel
                : record.formatLabel;

            return (
              <article key={record.id} className="group flex flex-col">
                {/* Clean Borderless Gallery Artwork Frame */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openRecordDrawer(record)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openRecordDrawer(record);
                    }
                  }}
                  aria-label={`Inspect ${record.catalogNumber} ${record.title}`}
                  className="relative aspect-square cursor-pointer overflow-hidden bg-white p-3.5 transition duration-300 sm:p-5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={record.coverUrl}
                    alt={`${record.catalogNumber} ${record.artist} — ${record.title}`}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Subtle Instant Play Trigger */}
                  <button
                    type="button"
                    onClick={(e) => handlePlayRelease(e, record)}
                    aria-label={
                      isCurrentRecordPlaying
                        ? `Pause ${record.title}`
                        : `Pre-listen ${record.title}`
                    }
                    className={`absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0A0A]/90 text-[#F4F3EF] transition sm:bottom-4 sm:right-4 ${
                      isCurrentRecordPlaying
                        ? "opacity-100 ring-1 ring-[var(--accent-cobalt)]"
                        : "opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    }`}
                  >
                    {isCurrentRecordPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Balanced Archival Metadata & Action Bar (Mobile-First + Aligned Desktop Grid) */}
                <div className="mt-4 flex flex-1 flex-col justify-between border-t border-[var(--line-on-light)] pt-3.5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="flex min-w-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-light-muted)] sm:text-xs">
                        <span className="shrink-0">{record.catalogNumber}</span>
                        <span className="shrink-0 text-[var(--ink-on-light-faint)]">·</span>
                        <span className="truncate">{record.artist}</span>
                      </p>

                      {isDirectSale ? (
                        <span className="flex shrink-0 items-center gap-2 font-mono text-xs font-medium tabular-nums text-[var(--ink-on-light)] sm:text-sm">
                          <span>
                            {formatPrice(record.inventory.priceCents, record.inventory.currency)}
                          </span>
                          <span
                            className={`status-dot ${statusMeta.dotClass}`}
                            title={statusMeta.label}
                          />
                        </span>
                      ) : (
                        <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-on-light-muted)]">
                          <span>{t.records.digitalBadge}</span>
                          <span className="status-dot bg-[var(--accent-emerald)]" />
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openRecordDrawer(record)}
                      className="mt-1.5 block w-full text-left text-xl font-normal tracking-tight text-[var(--ink-on-light)] transition hover:opacity-70"
                    >
                      {record.title}
                    </button>
                    <p className="mt-0.5 font-mono text-xs text-[var(--ink-on-light-faint)]">
                      {formatLabel}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--line-on-light)]/70 pt-3 font-mono text-[11px] tracking-[0.16em]">
                    <button
                      type="button"
                      onClick={() => openRecordDrawer(record)}
                      className="uppercase text-[var(--ink-on-light-muted)] transition hover:text-[var(--ink-on-light)]"
                    >
                      {t.records.tracklist}
                    </button>

                    {!isDirectSale ? (
                      <button
                        type="button"
                        onClick={() => openRecordDrawer(record)}
                        className="border-b border-[var(--ink-on-light)] pb-0.5 uppercase text-[var(--ink-on-light)] transition hover:border-[var(--accent-cobalt)]"
                      >
                        {t.records.getRelease}
                      </button>
                    ) : isSoldOut ? (
                      <button
                        type="button"
                        onClick={() => openRecordDrawer(record)}
                        className="border-b border-[var(--accent-crimson)]/60 pb-0.5 uppercase text-[var(--ink-on-light-muted)] transition hover:text-[var(--ink-on-light)]"
                      >
                        {t.records.soldOut}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addRecord(record)}
                        className="border-b border-[var(--ink-on-light)] pb-0.5 uppercase text-[var(--ink-on-light)] transition hover:border-[var(--accent-emerald)]"
                      >
                        {record.inventory.status === "preorder"
                          ? t.records.preorder
                          : t.records.addBag}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
