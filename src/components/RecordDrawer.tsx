"use client";

import React, { useEffect } from "react";
import { ArrowUpRight, Pause, Play, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { formatPrice } from "@/lib/format";
import { trackStoreOutbound } from "@/lib/analytics";

interface RecordDrawerProps {
  enableDirectStore?: boolean;
}

/**
 * Minimalist Right Release Dossier:
 * 1. Full catalog reference (ANMUAR005)
 * 2. Cover + Artist, Title, subtle Format/Date & Visual Artist credit
 * 3. Multi-paragraph justified Liner Notes
 * 4. Tracklist (Play/Pause, Track Name, MM:SS)
 * 5. Listen / Buy: single Proton Smart Link OR discreet Beatport / Bandcamp / Spotify links
 */
export function RecordDrawer({ enableDirectStore = false }: RecordDrawerProps) {
  const { selectedRecord, closeRecordDrawer, addRecord } = useCart();
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const { locale, t } = useLocale();

  useEffect(() => {
    if (!selectedRecord) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRecordDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedRecord, closeRecordDrawer]);

  if (!selectedRecord) return null;

  const isDirectSale =
    enableDirectStore &&
    (selectedRecord.purchaseMode === "direct_vinyl" ||
      selectedRecord.purchaseMode === "both");

  const linerNotesRaw =
    locale === "es"
      ? selectedRecord.descriptionEs || selectedRecord.description
      : selectedRecord.description;

  const linerParagraphs = linerNotesRaw
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const smartLink = selectedRecord.smartLinkUrl?.trim();

  const directPlatformLinks = [
    selectedRecord.beatportUrl
      ? { label: "Beatport", href: selectedRecord.beatportUrl }
      : null,
    selectedRecord.bandcampUrl
      ? { label: "Bandcamp", href: selectedRecord.bandcampUrl }
      : null,
    selectedRecord.spotifyUrl
      ? { label: "Spotify", href: selectedRecord.spotifyUrl }
      : null,
  ].filter((x): x is { label: string; href: string } => Boolean(x));

  const buildQueue = () =>
    selectedRecord.tracklist.map((tr) => ({
      id: tr.id,
      sourceType: "direct" as const,
      title: tr.title,
      artist: selectedRecord.artist,
      catalogRef: selectedRecord.catalogNumber,
      artworkUrl: selectedRecord.coverUrl,
      accentColor: selectedRecord.accentColor,
      durationSec: tr.durationSec,
      srcUrl: tr.previewUrl,
    }));

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedRecord.catalogNumber} ${selectedRecord.title}`}
    >
      {/* Backdrop */}
      <div className="flex-1" onClick={closeRecordDrawer} />

      {/* Clean Right Panel */}
      <div className="surface-light flex h-[100dvh] max-h-[100dvh] w-full max-w-md flex-col border-l border-[var(--line-on-light)] shadow-2xl">
        {/* 1. Reference Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--line-on-light)] px-6 py-4">
          <span className="font-mono text-xs tracking-[0.14em] text-[var(--ink-on-light)]">
            {selectedRecord.catalogNumber}
          </span>
          <button
            type="button"
            onClick={closeRecordDrawer}
            aria-label="Close"
            className="p-1 text-[var(--ink-on-light-muted)] transition hover:text-[var(--ink-on-light)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-7">
          {/* 2. Artwork + Artist, Title & Subtle Release Metadata */}
          <div className="grid grid-cols-[112px_1fr] items-center gap-5">
            <div className="aspect-square overflow-hidden bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedRecord.coverUrl}
                alt={`${selectedRecord.artist} — ${selectedRecord.title}`}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-[var(--ink-on-light-muted)]">
                {selectedRecord.artist}
              </p>
              <h2 className="mt-1 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink-on-light)]">
                {selectedRecord.title}
              </h2>

              <div className="mt-2.5 space-y-0.5 text-xs text-[var(--ink-on-light-faint)]">
                {(selectedRecord.formatLabel || selectedRecord.releaseDate) && (
                  <p className="font-mono text-[11px]">
                    {[selectedRecord.formatLabel, selectedRecord.releaseDate]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                {selectedRecord.visualArtist && (
                  <p>
                    {locale === "es" ? "Arte:" : "Artwork:"}{" "}
                    <span className="text-[var(--ink-on-light-muted)]">
                      {selectedRecord.visualArtist}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 3. Multi-Paragraph Justified Liner Notes */}
          {linerParagraphs.length > 0 && (
            <div className="mt-8 space-y-3.5 text-justify text-sm leading-[1.7] text-[var(--ink-on-light-muted)]">
              {linerParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}

          {/* 4. Minimal Tracklist: Play/Pause · Track Name · MM:SS */}
          {selectedRecord.tracklist.length > 0 && (
            <div className="mt-8 border-t border-[var(--line-on-light)]">
              <ul className="divide-y divide-[var(--line-on-light)]">
                {selectedRecord.tracklist.map((track) => {
                  const isThisTrack = currentTrack?.id === track.id;
                  const activePlaying = isThisTrack && isPlaying;
                  const queue = buildQueue();
                  const audioTrack = queue.find((q) => q.id === track.id)!;

                  return (
                    <li key={track.id}>
                      <button
                        type="button"
                        onClick={() => playTrack(audioTrack, queue)}
                        className={`flex w-full items-center justify-between gap-4 py-3.5 text-left transition ${
                          isThisTrack
                            ? "text-[var(--ink-on-light)]"
                            : "text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3.5">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                              isThisTrack
                                ? "border-[var(--ink-on-light)] bg-[var(--ink-on-light)] text-[#F4F3EF]"
                                : "border-[var(--line-on-light-strong)] text-[var(--ink-on-light)]"
                            }`}
                          >
                            {activePlaying ? (
                              <Pause className="h-3 w-3" />
                            ) : (
                              <Play className="ml-0.5 h-3 w-3" />
                            )}
                          </span>
                          <span
                            className={`truncate text-sm ${
                              isThisTrack ? "font-medium" : "font-normal"
                            }`}
                          >
                            {track.title}
                          </span>
                        </span>

                        {track.duration && (
                          <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--ink-on-light-faint)]">
                            {track.duration}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* 5. Listen / Buy Links (Proton Smart Link OR Beatport / Bandcamp / Spotify) */}
          {(smartLink || directPlatformLinks.length > 0) && (
            <div className="mt-8 border-t border-[var(--line-on-light)] pt-6">
              {smartLink ? (
                <a
                  href={smartLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackStoreOutbound({
                      store: "SmartLink",
                      catalogNumber: selectedRecord.catalogNumber,
                      title: selectedRecord.title,
                      url: smartLink,
                    })
                  }
                  className="inline-flex items-center gap-2 border border-[var(--ink-on-light)] px-5 py-2.5 text-xs font-medium tracking-[0.02em] text-[var(--ink-on-light)] transition hover:bg-[var(--ink-on-light)] hover:text-[#F4F3EF]"
                >
                  <span>{t.records.listenAndBuy}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <div>
                  <p className="mb-3 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-light-faint)]">
                    Listen / Buy
                  </p>
                  <div className="flex flex-wrap items-center gap-6">
                    {directPlatformLinks.map((store) => (
                      <a
                        key={store.label}
                        href={store.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackStoreOutbound({
                            store: store.label,
                            catalogNumber: selectedRecord.catalogNumber,
                            title: selectedRecord.title,
                            url: store.href,
                          })
                        }
                        className="inline-flex items-center gap-1 border-b border-[var(--line-on-light-strong)] pb-0.5 text-xs font-medium text-[var(--ink-on-light)] transition hover:border-[var(--ink-on-light)] hover:opacity-70"
                      >
                        <span>{store.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Future Direct Physical Store Footer (Dormant unless enableDirectStore is ON) */}
        {isDirectSale && (
          <div className="shrink-0 border-t border-[var(--line-on-light)] bg-[#E7E7E4] px-6 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => addRecord(selectedRecord)}
              className="flex w-full items-center justify-center gap-2 bg-[#0A0A0A] py-3 text-xs font-medium tracking-[0.04em] text-[#F4F3EF] transition hover:opacity-90"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>
                {t.records.addToBagCta} —{" "}
                {formatPrice(
                  selectedRecord.inventory.priceCents,
                  selectedRecord.inventory.currency
                )}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
