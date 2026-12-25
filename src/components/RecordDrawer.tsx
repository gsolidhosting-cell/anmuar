"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { ACCENT_DOT_CLASS, getStatusMeta } from "@/lib/accents";
import { formatPrice } from "@/lib/format";
import { ES_RECORD_COPY } from "@/lib/i18n";
import { trackReleaseListSignup, trackStoreOutbound } from "@/lib/analytics";

interface RecordDrawerProps {
  enableDirectStore?: boolean;
}

export function RecordDrawer({ enableDirectStore = false }: RecordDrawerProps) {
  const { selectedRecord, closeRecordDrawer, addRecord } = useCart();
  const { currentTrack, isPlaying, playTrack, enqueueTrack } = useAudio();
  const { locale, t } = useLocale();
  const [repressEmail, setRepressEmail] = useState("");
  const [repressState, setRepressState] = useState<"idle" | "sending" | "done">("idle");

  useEffect(() => {
    setRepressEmail("");
    setRepressState("idle");
  }, [selectedRecord?.id]);

  const handleRepressAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord || !repressEmail.trim() || repressState === "sending") return;
    setRepressState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: repressEmail,
          interest: `repress:${selectedRecord.catalogNumber}`,
          locale,
        }),
      });
      if (res.ok) {
        trackReleaseListSignup(`repress:${selectedRecord.catalogNumber}`);
        setRepressState("done");
        setRepressEmail("");
      } else {
        setRepressState("idle");
      }
    } catch {
      setRepressState("idle");
    }
  };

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

  const statusMeta = getStatusMeta(selectedRecord.inventory.status);
  const localizedStatusLabel =
    selectedRecord.inventory.status === "in_stock"
      ? t.records.statusInStock
      : selectedRecord.inventory.status === "preorder"
      ? t.records.statusPreorder
      : t.records.statusSoldOut;
  const esCopy = locale === "es" ? ES_RECORD_COPY[selectedRecord.id] : undefined;
  const isDirectSale =
    selectedRecord.purchaseMode === "direct_vinyl" ||
    selectedRecord.purchaseMode === "both" ||
    enableDirectStore;
  const availableQty = Math.max(
    0,
    selectedRecord.inventory.stockQty - selectedRecord.inventory.reservedQty
  );
  const isSoldOut = selectedRecord.inventory.status === "sold_out" || availableQty === 0;

  const formatLabel =
    locale === "es"
      ? selectedRecord.formatLabelEs || esCopy?.formatLabel || selectedRecord.formatLabel
      : selectedRecord.formatLabel;
  const description =
    locale === "es"
      ? selectedRecord.descriptionEs || esCopy?.description || selectedRecord.description
      : selectedRecord.description;
  const pressingDetails =
    locale === "es"
      ? selectedRecord.pressingDetailsEs ||
        esCopy?.pressingDetails ||
        selectedRecord.pressingDetails
      : selectedRecord.pressingDetails;

  const storeLinks = [
    selectedRecord.bandcampUrl
      ? {
          label: "Bandcamp",
          href: selectedRecord.bandcampUrl,
          hoverBorder: "hover:border-[var(--accent-cobalt)]",
        }
      : null,
    selectedRecord.beatportUrl
      ? {
          label: "Beatport",
          href: selectedRecord.beatportUrl,
          hoverBorder: "hover:border-[var(--accent-emerald)]",
        }
      : null,
    selectedRecord.junoUrl
      ? {
          label: "Juno",
          href: selectedRecord.junoUrl,
          hoverBorder: "hover:border-[var(--accent-ochre)]",
        }
      : null,
    selectedRecord.spotifyUrl
      ? {
          label: "Spotify",
          href: selectedRecord.spotifyUrl,
          hoverBorder: "hover:border-[var(--accent-emerald)]",
        }
      : null,
    selectedRecord.soundcloudUrl
      ? {
          label: "SoundCloud",
          href: selectedRecord.soundcloudUrl,
          hoverBorder: "hover:border-[var(--accent-magenta)]",
        }
      : null,
    selectedRecord.discogsUrl
      ? {
          label: "Discogs",
          href: selectedRecord.discogsUrl,
          hoverBorder: "hover:border-[var(--accent-ochre)]",
        }
      : null,
  ].filter((x): x is { label: string; href: string; hoverBorder: string } => Boolean(x));

  const buildQueue = () =>
    selectedRecord.tracklist.map((t) => ({
      id: t.id,
      sourceType: "direct" as const,
      title: `${t.position} — ${t.title}`,
      artist: selectedRecord.artist,
      catalogRef: selectedRecord.catalogNumber,
      artworkUrl: selectedRecord.coverUrl,
      accentColor: selectedRecord.accentColor,
      durationSec: t.durationSec,
      srcUrl: t.previewUrl,
    }));

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedRecord.catalogNumber} ${selectedRecord.title} dossier`}
    >
      {/* Backdrop */}
      <div className="flex-1" onClick={closeRecordDrawer} />

      {/* Archival Dossier Panel */}
      <div className="surface-light flex h-[100dvh] max-h-[100dvh] w-full max-w-lg flex-col border-l border-[var(--line-on-light-strong)] shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--line-on-light)] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em]">
            <span className={`status-dot ${ACCENT_DOT_CLASS[selectedRecord.accentColor]}`} />
            <span className="font-medium">{selectedRecord.catalogNumber}</span>
            <span className="text-[var(--ink-on-light-faint)]">/</span>
            <span className="text-[var(--ink-on-light-muted)]">{selectedRecord.sku}</span>
          </div>
          <button
            type="button"
            onClick={closeRecordDrawer}
            aria-label="Close release dossier"
            className="border border-[var(--line-on-light)] p-1.5 text-[var(--ink-on-light)] transition hover:border-[var(--accent-cobalt)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6 sm:py-6">
          <div className="grid grid-cols-[96px_1fr] gap-4 border-b border-[var(--line-on-light)] pb-6 sm:grid-cols-[120px_1fr] sm:gap-5">
            <div className="aspect-square overflow-hidden border border-[var(--line-on-light)] bg-white p-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedRecord.coverUrl}
                alt={selectedRecord.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light-muted)]">
                  <span
                    className={`status-dot ${
                      isDirectSale ? statusMeta.dotClass : "bg-[var(--accent-emerald)]"
                    }`}
                  />
                  <span>
                    {isDirectSale ? localizedStatusLabel : t.records.digitalBadge}
                  </span>
                  {isDirectSale && !isSoldOut && selectedRecord.format !== "digital" && (
                    <span className="text-[var(--ink-on-light-faint)]">
                      · {availableQty} {t.records.leftSuffix}
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-[var(--ink-on-light)]">
                  {selectedRecord.title}
                </h2>
                <p className="text-base text-[var(--ink-on-light-muted)]">
                  {selectedRecord.artist}
                </p>
              </div>

              <div className="mt-3 flex items-baseline justify-between font-mono text-xs">
                <span className="text-[var(--ink-on-light-muted)]">{formatLabel}</span>
                {isDirectSale && (
                  <span className="text-base font-medium tabular-nums">
                    {formatPrice(
                      selectedRecord.inventory.priceCents,
                      selectedRecord.inventory.currency
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Description + Digger Specs */}
          <div className="border-b border-[var(--line-on-light)] py-5 space-y-3">
            <p className="text-[15px] leading-relaxed text-[var(--ink-on-light)]">
              {description}
            </p>
            {pressingDetails && (
              <p className="font-mono text-xs leading-relaxed text-[var(--ink-on-light-muted)]">
                {pressingDetails}
              </p>
            )}

            {(selectedRecord.cutSpeed || selectedRecord.sonicTags || selectedRecord.stockists) && (
              <div className="space-y-2 border-t border-[var(--line-on-light)] pt-3.5 font-mono text-xs">
                {selectedRecord.cutSpeed && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="uppercase tracking-[0.14em] text-[var(--ink-on-light-faint)]">
                      {t.records.cutSpeedLabel}
                    </span>
                    <span className="text-[var(--ink-on-light)]">{selectedRecord.cutSpeed}</span>
                  </div>
                )}
                {selectedRecord.sonicTags && selectedRecord.sonicTags.length > 0 && (
                  <p className="text-[var(--ink-on-light-muted)]">
                    {selectedRecord.sonicTags.join(" · ")}
                  </p>
                )}
                {selectedRecord.stockists && selectedRecord.stockists.length > 0 && (
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                    <span className="uppercase tracking-[0.14em] text-[var(--ink-on-light-faint)]">
                      {t.records.stockistsLabel}
                    </span>
                    <span className="text-right text-[var(--ink-on-light-muted)]">
                      {selectedRecord.stockists.join(" · ")}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Interactive Tracklist */}
          <div className="py-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light-muted)]">
              <span>{t.records.tracklistHeading}</span>
              <span>{t.records.clickToListen}</span>
            </div>

            <ul className="divide-y divide-[var(--line-on-light)] border-y border-[var(--line-on-light)]">
              {selectedRecord.tracklist.map((track) => {
                const isThisTrack = currentTrack?.id === track.id;
                const activePlaying = isThisTrack && isPlaying;
                const queue = buildQueue();
                const audioTrack = queue.find((q) => q.id === track.id)!;

                return (
                  <li
                    key={track.id}
                    className={`flex items-center justify-between gap-3 py-3 transition ${
                      isThisTrack ? "bg-[#E9E7DF]/70 px-2 -mx-2" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => playTrack(audioTrack, queue)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[10px] transition ${
                          isThisTrack
                            ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                            : "border-[var(--line-on-light)] text-[var(--ink-on-light-muted)]"
                        }`}
                      >
                        {activePlaying ? (
                          <Pause className="h-3 w-3" />
                        ) : (
                          <Play className="ml-0.5 h-3 w-3" />
                        )}
                      </span>
                      <span className="w-7 shrink-0 font-mono text-xs text-[var(--ink-on-light-muted)]">
                        {track.position}
                      </span>
                      <span className="truncate text-sm font-medium text-[var(--ink-on-light)]">
                        {track.title}
                      </span>
                    </button>

                    <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-[var(--ink-on-light-muted)]">
                      {track.bpm && <span className="hidden sm:inline">{track.bpm} BPM</span>}
                      <span className="tabular-nums">{track.duration}</span>
                      <button
                        type="button"
                        onClick={() => enqueueTrack(audioTrack)}
                        title="Add to audio queue"
                        className="border border-[var(--line-on-light)] px-2 py-0.5 text-[11px] uppercase hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-on-light)]"
                      >
                        +Q
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* External Digital Stores Block (shown inline when direct sale is also active) */}
            {isDirectSale && storeLinks.length > 0 && (
              <div className="mt-5 border-t border-[var(--line-on-light)] pt-4">
                <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light-muted)]">
                  {t.records.availableOn}
                </p>
                <div className="flex flex-wrap gap-2">
                  {storeLinks.map((store) => (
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
                      className={`inline-flex items-center gap-1.5 border border-[var(--line-on-light-strong)] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-on-light)] transition ${store.hoverBorder}`}
                    >
                      <span>{store.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer: External Digital Store CTAs OR Direct Vinyl Checkout / Repress */}
        <div className="shrink-0 border-t border-[var(--line-on-light)] bg-[#EFECE5] px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6">
          {!isDirectSale ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light-muted)]">
                <span className="flex items-center gap-2">
                  <span className="status-dot bg-[var(--accent-cobalt)]" />
                  <span>{t.records.availableOn}</span>
                </span>
              </div>

              {storeLinks.length > 0 ? (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {storeLinks.map((store, idx) => (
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
                      className={`inline-flex items-center justify-center gap-1.5 border px-3 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition ${
                        idx === 0
                          ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F3EF] hover:border-[var(--accent-cobalt)]"
                          : `border-[var(--line-on-light-strong)] bg-[#F4F3EF] text-[var(--ink-on-light)] ${store.hoverBorder}`
                      }`}
                    >
                      <span>{store.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="font-mono text-xs text-[var(--ink-on-light-muted)]">
                  {t.records.digitalNote}
                </p>
              )}
            </div>
          ) : isSoldOut ? (
            repressState === "done" ? (
              <p className="flex items-center justify-center gap-2 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light)]">
                <span className="status-dot bg-[var(--accent-emerald)]" />
                <span>{t.records.repressSaved}</span>
              </p>
            ) : (
              <form onSubmit={handleRepressAlert} className="space-y-2.5">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light-muted)]">
                  <span className="status-dot bg-[var(--accent-crimson)]" />
                  <span>{t.records.repressTitle}</span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={repressEmail}
                    onChange={(e) => setRepressEmail(e.target.value)}
                    placeholder={t.records.repressPlaceholder}
                    className="min-w-0 flex-1 border border-[var(--line-on-light-strong)] bg-[#F4F3EF] px-3 py-2.5 text-sm text-[var(--ink-on-light)] placeholder:text-[var(--ink-on-light-faint)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={repressState === "sending"}
                    className="shrink-0 border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F3EF] transition hover:border-[var(--accent-ochre)]"
                  >
                    {t.records.repressCta}
                  </button>
                </div>
              </form>
            )
          ) : (
            <button
              type="button"
              onClick={() => addRecord(selectedRecord)}
              className="flex w-full items-center justify-center gap-2 border border-[#0A0A0A] bg-[#0A0A0A] py-3 font-mono text-xs uppercase tracking-[0.2em] text-[#F4F3EF] transition hover:border-[var(--accent-emerald)]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>
                {selectedRecord.inventory.status === "preorder"
                  ? t.records.preorderCta
                  : t.records.addToBagCta}{" "}
                —{" "}
                {formatPrice(
                  selectedRecord.inventory.priceCents,
                  selectedRecord.inventory.currency
                )}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
