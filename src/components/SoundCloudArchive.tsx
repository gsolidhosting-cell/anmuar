"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import type { SoundCloudFeedItem } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { formatArchivalDate, formatDurationMs } from "@/lib/format";

interface SoundCloudArchiveProps {
  initialItems: SoundCloudFeedItem[];
  profileUrl: string;
}

export function SoundCloudArchive({
  initialItems,
  profileUrl,
}: SoundCloudArchiveProps) {
  const { currentTrack, isPlaying, currentTime, duration, playTrack } = useAudio();
  const { t } = useLocale();
  const [items, setItems] = useState<SoundCloudFeedItem[]>(initialItems);
  const [feedSource, setFeedSource] = useState<"live" | "curated_fallback">("curated_fallback");

  // Sync hourly cached feed from GET /api/soundcloud/feed
  useEffect(() => {
    let active = true;
    fetch("/api/soundcloud/feed")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            items?: SoundCloudFeedItem[];
            source?: "live" | "curated_fallback";
          } | null
        ) => {
          if (!active || !data?.items || data.items.length === 0) return;
          setItems(data.items);
          if (data.source) setFeedSource(data.source);
        }
      )
      .catch(() => {
        // Retain SSR initial archive cleanly
      });
    return () => {
      active = false;
    };
  }, []);

  const toAudioTrack = (item: SoundCloudFeedItem) => ({
    id: item.id,
    sourceType: "soundcloud" as const,
    title: item.title,
    artist: item.artist || "ANMUAR",
    catalogRef: item.series || "SC ARCHIVE",
    artworkUrl: item.artwork_url || "/artworks/anmuar3.jpg",
    accentColor: (item.kind === "live_set" ? "crimson" : "cobalt") as
      | "crimson"
      | "cobalt",
    durationSec: Math.round(item.duration_ms / 1000) || 10,
    srcUrl: item.permalink_url,
    fallbackSrcUrl: item.fallbackAudioUrl || "/audio/anm-052-a1.wav",
    soundcloudPermalink: item.permalink_url,
  });

  const handlePlayMix = (item: SoundCloudFeedItem) => {
    const queue = items.map(toAudioTrack);
    const chosen = queue.find((q) => q.id === item.id);
    if (chosen) playTrack(chosen, queue);
  };

  return (
    <div id="records-soundcloud">
      {/* Header Status Strip */}
      <div className="mb-6 flex flex-col gap-3 border-y border-[var(--line-on-light)] py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="status-dot bg-[var(--accent-emerald)]" />
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-light)]">
            {t.soundcloud.heading}
          </p>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.15em] text-[var(--ink-on-light-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="status-dot bg-[var(--accent-emerald)]" />
            <span>
              {feedSource === "live" ? t.soundcloud.syncedLive : t.soundcloud.archivalIndex}
            </span>
          </span>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border border-[var(--line-on-light)] px-3 py-1.5 text-[var(--ink-on-light)] transition hover:border-[var(--accent-emerald)]"
          >
            <span>{t.soundcloud.profile}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Rows with Monochrome Waveforms */}
      <div className="divide-y divide-[var(--line-on-light)] border-b border-[var(--line-on-light)]">
        {items.map((item, idx) => {
          const isCurrent = currentTrack?.id === item.id;
          const activePlaying = isCurrent && isPlaying;
          const isLive = item.kind === "live_set";
          const progressRatio =
            isCurrent && duration > 0 ? Math.min(1, currentTime / duration) : 0;

          return (
            <div
              key={item.id}
              className={`group grid grid-cols-1 gap-4 py-5 transition lg:grid-cols-12 lg:items-center ${
                isCurrent ? "bg-[#EAE8E0]/80 px-3 -mx-3" : ""
              }`}
            >
              {/* Left: Index + Meta */}
              <div className="flex items-start gap-4 lg:col-span-5">
                <span className="pt-1 font-mono text-xs text-[var(--ink-on-light-faint)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className="h-14 w-14 shrink-0 overflow-hidden border border-[var(--line-on-light)] bg-white p-0.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.artwork_url || "/artworks/anmuar3.jpg"}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em]">
                    <span
                      className={`status-dot ${
                        isLive
                          ? "bg-[var(--accent-crimson)] animate-live-dot"
                          : "bg-[var(--accent-magenta)]"
                      }`}
                    />
                    <span className="text-[var(--ink-on-light-muted)]">
                      {item.series || "ARCHIVE"}
                    </span>
                    <span className="text-[var(--ink-on-light-faint)]">·</span>
                    <span className="text-[var(--ink-on-light-faint)]">
                      {formatArchivalDate(item.created_at)}
                    </span>
                    {item.bpmRange && (
                      <>
                        <span className="hidden text-[var(--ink-on-light-faint)] sm:inline">·</span>
                        <span className="hidden text-[var(--ink-on-light-faint)] sm:inline">
                          {item.bpmRange}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-1.5 text-base font-medium leading-snug text-[var(--ink-on-light)]">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Center: Monochrome Waveform Visualization */}
              <div className="lg:col-span-4">
                <button
                  type="button"
                  onClick={() => handlePlayMix(item)}
                  aria-label={`Play ${item.title}`}
                  className="flex h-11 w-full items-end gap-[2px] border-b border-[var(--line-on-light)] pb-1.5 text-left"
                >
                  {item.waveform_bars.map((amp, barIdx) => {
                    const ratio = barIdx / item.waveform_bars.length;
                    const played = isCurrent && ratio <= progressRatio;
                    return (
                      <span
                        key={barIdx}
                        style={{
                          height: `${Math.round(amp * 100)}%`,
                          backgroundColor: played
                            ? isLive
                              ? "var(--accent-crimson)"
                              : "var(--accent-cobalt)"
                            : "rgba(10, 10, 10, 0.28)",
                        }}
                        className="flex-1 transition-colors duration-150 group-hover:opacity-90"
                      />
                    );
                  })}
                </button>
              </div>

              {/* Right: Duration + [ PLAY MIX ] + [ SOUNDCLOUD ↗ ] */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 lg:col-span-3 lg:justify-end">
                <span className="font-mono text-xs tabular-nums text-[var(--ink-on-light-muted)]">
                  {formatDurationMs(item.duration_ms)}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePlayMix(item)}
                    className={`inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition ${
                      activePlaying
                        ? "border-[var(--accent-cobalt)] bg-[#0A0A0A] text-[#F4F3EF]"
                        : "border-[var(--ink-on-light)] text-[var(--ink-on-light)] hover:border-[var(--accent-cobalt)]"
                    }`}
                  >
                    {activePlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>{t.soundcloud.pauseMix}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>{t.soundcloud.playMix}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={item.permalink_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-[var(--line-on-light)] px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-on-light-muted)] transition hover:border-[var(--accent-emerald)] hover:text-[var(--ink-on-light)]"
                  >
                    <span>SOUNDCLOUD ↗</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
