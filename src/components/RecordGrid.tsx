"use client";

import React, { useMemo, useState } from "react";
import { List, Pause, Play, Plus } from "lucide-react";
import type { InventoryStatus, RecordFormat, VinylRecord } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useCart } from "@/context/CartContext";
import { ACCENT_HOVER_BORDER_CLASS, getStatusMeta } from "@/lib/accents";
import { formatPrice } from "@/lib/format";

interface RecordGridProps {
  records: VinylRecord[];
}

const FORMAT_FILTERS: Array<{ value: "all" | RecordFormat; label: string }> = [
  { value: "all", label: "All Formats" },
  { value: "LP", label: "LP" },
  { value: '12"', label: '12"' },
  { value: "limited", label: "Limited" },
  { value: "digital", label: "Digital" },
];

const STATUS_FILTERS: Array<{ value: "all" | InventoryStatus; label: string; dot?: string }> = [
  { value: "all", label: "All Status" },
  { value: "in_stock", label: "In Stock", dot: "bg-[var(--accent-emerald)]" },
  { value: "preorder", label: "Preorder", dot: "bg-[var(--accent-ochre)]" },
  { value: "sold_out", label: "Sold Out", dot: "bg-[var(--accent-crimson)]" },
];

export function RecordGrid({ records }: RecordGridProps) {
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const { addRecord, openRecordDrawer } = useCart();

  const [formatFilter, setFormatFilter] = useState<"all" | RecordFormat>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | InventoryStatus>("all");

  const filtered = useMemo(() => {
    return records.filter((rec) => {
      if (formatFilter !== "all" && rec.format !== formatFilter) return false;
      if (statusFilter !== "all" && rec.inventory.status !== statusFilter) return false;
      return true;
    });
  }, [records, formatFilter, statusFilter]);

  const handlePlayRelease = (record: VinylRecord) => {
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
      {/* Archival Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 border-y border-[var(--line-on-light)] py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-light-muted)]">
            Format
          </span>
          {FORMAT_FILTERS.map((f) => {
            const active = formatFilter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setFormatFilter(f.value)}
                className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition ${
                  active
                    ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                    : "border-[var(--line-on-light)] text-[var(--ink-on-light-muted)] hover:border-[var(--line-on-light-strong)] hover:text-[var(--ink-on-light)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-light-muted)]">
            Availability
          </span>
          {STATUS_FILTERS.map((s) => {
            const active = statusFilter === s.value;
            return (
              <button
                key={s.value}
                type="button"
                onClick={() => setStatusFilter(s.value)}
                className={`inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition ${
                  active
                    ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                    : "border-[var(--line-on-light)] text-[var(--ink-on-light-muted)] hover:border-[var(--line-on-light-strong)] hover:text-[var(--ink-on-light)]"
                }`}
              >
                {s.dot && <span className={`status-dot ${s.dot}`} />}
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Catalogue Grid (Hivern Discs Archival Precision) */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--line-on-light)] p-12 text-center font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-light-muted)]">
          No releases match the selected archival filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((record) => {
            const statusMeta = getStatusMeta(record.inventory.status);
            const availableQty = Math.max(
              0,
              record.inventory.stockQty - record.inventory.reservedQty
            );
            const isSoldOut = record.inventory.status === "sold_out" || availableQty === 0;
            const isCurrentRecordPlaying =
              isPlaying && currentTrack?.catalogRef === record.catalogNumber;

            return (
              <article
                key={record.id}
                className={`group flex flex-col border border-[var(--line-on-light)] bg-[#F7F6F2] transition ${ACCENT_HOVER_BORDER_CLASS[record.accentColor]}`}
              >
                {/* Top Reference Strip */}
                <div className="flex items-center justify-between border-b border-[var(--line-on-light)] px-4 py-3 font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="font-medium text-[var(--ink-on-light)]">
                    {record.catalogNumber}
                  </span>
                  <span className="flex items-center gap-2 text-[var(--ink-on-light-muted)]">
                    <span className={`status-dot ${statusMeta.dotClass}`} />
                    <span>{statusMeta.label}</span>
                  </span>
                </div>

                {/* Sleeve Cover with Instant Play Overlay */}
                <div className="relative aspect-square overflow-hidden border-b border-[var(--line-on-light)] bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={record.coverUrl}
                    alt={`${record.catalogNumber} ${record.artist} — ${record.title}`}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Micro-tag for Limited / Preorder */}
                  {(record.format === "limited" || record.inventory.status === "preorder") && (
                    <span className="absolute left-3 top-3 border border-[var(--accent-ochre)] bg-[#F4F3EF]/95 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-light)]">
                      {record.format === "limited" ? "LTD EDITION" : "PREORDER"}
                    </span>
                  )}

                  {/* Quick Audio Preview Trigger */}
                  <button
                    type="button"
                    onClick={() => handlePlayRelease(record)}
                    aria-label={
                      isCurrentRecordPlaying
                        ? `Pause ${record.title}`
                        : `Pre-listen ${record.title}`
                    }
                    className={`absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center border bg-[#0A0A0A]/90 text-[#F4F3EF] transition ${
                      isCurrentRecordPlaying
                        ? "border-[var(--accent-cobalt)]"
                        : "border-white/25 hover:border-[var(--accent-cobalt)]"
                    }`}
                  >
                    {isCurrentRecordPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Archival Metadata Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-on-light-muted)]">
                        {record.formatLabel}
                      </p>
                      <span className="font-mono text-[15px] font-medium tabular-nums text-[var(--ink-on-light)]">
                        {formatPrice(record.inventory.priceCents, record.inventory.currency)}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-medium leading-snug tracking-tight text-[var(--ink-on-light)]">
                      {record.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--ink-on-light-muted)]">
                      {record.artist} · {record.year}
                    </p>

                    {record.editionNote && (
                      <p className="mt-2.5 font-mono text-xs text-[var(--ink-on-light-faint)]">
                        {record.editionNote}
                      </p>
                    )}
                  </div>

                  {/* Action Row */}
                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[var(--line-on-light)] pt-4 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => openRecordDrawer(record)}
                      className="inline-flex items-center justify-center gap-1.5 border border-[var(--line-on-light)] px-2 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-on-light)] transition hover:border-[var(--accent-cobalt)] sm:px-3 sm:text-xs sm:tracking-[0.14em]"
                    >
                      <List className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Tracklist ({record.tracklist.length})</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSoldOut}
                      onClick={() => addRecord(record)}
                      className={`inline-flex items-center justify-center gap-1.5 border px-2 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] transition sm:px-3 sm:text-xs sm:tracking-[0.14em] ${
                        isSoldOut
                          ? "cursor-not-allowed border-[var(--accent-crimson)]/40 text-[var(--ink-on-light-faint)]"
                          : "border-[var(--ink-on-light)] bg-[#0A0A0A] text-[#F4F3EF] hover:border-[var(--accent-emerald)]"
                      }`}
                    >
                      {isSoldOut ? (
                        <span>Sold Out</span>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">
                            {record.inventory.status === "preorder" ? "Preorder" : "Add to Bag"}
                          </span>
                        </>
                      )}
                    </button>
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
