"use client";

import React, { useMemo, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { VinylRecord } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { formatPrice } from "@/lib/format";

interface RecordGridProps {
  records: VinylRecord[];
  enableDirectStore?: boolean;
  showFilters?: boolean;
}

export function RecordGrid({
  records,
  enableDirectStore = false,
  showFilters = false,
}: RecordGridProps) {
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const { addRecord, openRecordDrawer } = useCart();
  const { t } = useLocale();

  // Simplified future-ready filter: All / Vinyl / Digital (hidden until physical editions exist)
  const [filter, setFilter] = useState<"all" | "vinyl" | "digital">("all");

  const filtered = useMemo(() => {
    if (!showFilters || filter === "all") return records;
    return records.filter((rec) => {
      if (filter === "digital") return rec.format === "digital";
      return rec.format !== "digital";
    });
  }, [records, filter, showFilters]);

  const handlePlayRelease = (e: React.MouseEvent, record: VinylRecord) => {
    e.stopPropagation();
    if (record.tracklist.length === 0) return;
    const queue = record.tracklist.map((tr) => ({
      id: tr.id,
      sourceType: "direct" as const,
      title: tr.title,
      artist: record.artist,
      catalogRef: record.catalogNumber,
      artworkUrl: record.coverUrl,
      accentColor: record.accentColor,
      durationSec: tr.durationSec,
      srcUrl: tr.previewUrl,
    }));
    playTrack(queue[0], queue);
  };

  return (
    <div>
      {/* Future-Ready Simplified Filter Strip (Hidden by default while digital-only) */}
      {showFilters && (
        <div className="mb-12 flex items-center gap-7 border-b border-[var(--line-on-light)] pb-4 text-xs">
          {(
            [
              { value: "all", label: t.records.filterAll },
              { value: "vinyl", label: t.records.filterVinyl },
              { value: "digital", label: t.records.filterDigital },
            ] as const
          ).map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={`border-b pb-1 transition ${
                  active
                    ? "border-[var(--ink-on-light)] text-[var(--ink-on-light)]"
                    : "border-transparent text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Minimalist Gallery Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-[var(--ink-on-light-muted)]">
          {t.records.emptyFilter}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((record) => {
            const isDirectSale =
              enableDirectStore &&
              (record.purchaseMode === "direct_vinyl" ||
                record.purchaseMode === "both");
            const isCurrentRecordPlaying =
              isPlaying && currentTrack?.catalogRef === record.catalogNumber;

            return (
              <article key={record.id} className="group flex flex-col">
                {/* 1. Full Official Label Reference Above Artwork */}
                <p className="mb-2.5 font-mono text-[11px] tracking-[0.14em] text-[var(--ink-on-light-muted)]">
                  {record.catalogNumber}
                </p>

                {/* 2. Clean Square Artwork */}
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
                  aria-label={`${record.catalogNumber} ${record.artist} — ${record.title}`}
                  className="relative aspect-square cursor-pointer overflow-hidden bg-white p-4 transition duration-300 sm:p-5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={record.coverUrl}
                    alt={`${record.catalogNumber} ${record.artist} — ${record.title}`}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.025]"
                  />

                  {/* Discreet Instant Play Button */}
                  {record.tracklist.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => handlePlayRelease(e, record)}
                      aria-label={
                        isCurrentRecordPlaying
                          ? `Pause ${record.title}`
                          : `Play ${record.title}`
                      }
                      className={`absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0A0A0A]/85 text-[#F4F3EF] transition ${
                        isCurrentRecordPlaying
                          ? "opacity-100"
                          : "opacity-85 sm:opacity-0 sm:group-hover:opacity-100"
                      }`}
                    >
                      {isCurrentRecordPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="ml-0.5 h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {/* 3. Pure Minimalist Release Info: Artist, Title & Get & Listen */}
                <div className="mt-4 flex items-end justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => openRecordDrawer(record)}
                    className="min-w-0 text-left transition hover:opacity-70"
                  >
                    <p className="truncate text-sm text-[var(--ink-on-light-muted)]">
                      {record.artist}
                    </p>
                    <h3 className="mt-0.5 truncate text-lg font-medium tracking-[-0.015em] text-[var(--ink-on-light)]">
                      {record.title}
                    </h3>
                  </button>

                  {isDirectSale ? (
                    <div className="flex shrink-0 items-center gap-3 text-xs">
                      <span className="font-mono tabular-nums text-[var(--ink-on-light-muted)]">
                        {formatPrice(
                          record.inventory.priceCents,
                          record.inventory.currency
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => addRecord(record)}
                        className="border-b border-[var(--ink-on-light)] pb-0.5 text-xs font-medium text-[var(--ink-on-light)] transition hover:opacity-65"
                      >
                        {t.records.addBag}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openRecordDrawer(record)}
                      className="shrink-0 border-b border-[var(--line-on-light-strong)] pb-0.5 text-xs font-medium text-[var(--ink-on-light)] transition hover:border-[var(--ink-on-light)] hover:opacity-75"
                    >
                      {t.records.getListen}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
