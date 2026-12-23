"use client";

import React, { useEffect, useState } from "react";
import {
  ListMusic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
  ArrowUpRight,
} from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { ACCENT_DOT_CLASS, ACCENT_CSS_VAR } from "@/lib/accents";
import { formatDurationSeconds } from "@/lib/format";
import { SEED_RECORDS } from "@/data/seed";

export function PersistentAudioPlayer() {
  const {
    currentTrack,
    queue,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    muted,
    activeEngine,
    playTrack,
    removeFromQueue,
    clearQueue,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    setVolume,
    toggleMute,
  } = useAudio();
  const { t } = useLocale();

  const [queueOpen, setQueueOpen] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);

  // Automatically re-open the persistent dock whenever a track begins playing
  useEffect(() => {
    if (isPlaying && currentTrack) {
      setDockDismissed(false);
    }
  }, [isPlaying, currentTrack]);

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleQuickStart = () => {
    const featured = SEED_RECORDS[0];
    const first = featured.tracklist[0];
    if (!first) return;
    playTrack(
      {
        id: first.id,
        sourceType: "direct",
        title: `${first.position} — ${first.title}`,
        artist: featured.artist,
        catalogRef: featured.catalogNumber,
        artworkUrl: featured.coverUrl,
        accentColor: featured.accentColor,
        durationSec: first.durationSec,
        srcUrl: first.previewUrl,
      },
      featured.tracklist.map((t) => ({
        id: t.id,
        sourceType: "direct",
        title: `${t.position} — ${t.title}`,
        artist: featured.artist,
        catalogRef: featured.catalogNumber,
        artworkUrl: featured.coverUrl,
        accentColor: featured.accentColor,
        durationSec: t.durationSec,
        srcUrl: t.previewUrl,
      }))
    );
  };

  // Keep the pure-cinema hero completely unobstructed until the user starts playback.
  // Once active, the player remains persistently docked across every section.
  if (!currentTrack || dockDismissed) {
    return (
      <div className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-8">
        <button
          type="button"
          onClick={() => {
            setDockDismissed(false);
            if (!currentTrack) {
              handleQuickStart();
            } else {
              togglePlay();
            }
          }}
          aria-label="Open ANMUAR Audio Deck and play"
          className="inline-flex items-center gap-2.5 border border-[var(--line-on-dark-strong)] bg-[#0A0A0A]/88 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark)] backdrop-blur-md transition hover:border-[var(--accent-cobalt)]"
        >
          <span
            className={`status-dot ${
              isPlaying
                ? "bg-[var(--accent-emerald)] animate-live-dot"
                : "bg-[var(--accent-cobalt)]"
            }`}
          />
          <span>
            {currentTrack ? currentTrack.catalogRef || t.player.deck : t.player.listen}
          </span>
          <Play className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!currentTrack || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekTo(ratio * duration);
  };

  const accentVar = currentTrack
    ? ACCENT_CSS_VAR[currentTrack.accentColor]
    : "var(--accent-cobalt)";

  return (
    <aside
      aria-label="Persistent Audio Player"
      className="fixed inset-x-0 bottom-0 z-50 bg-[#0A0A0A]/96 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
    >
      {/* 1px Chromatic Gradient Thread above Persistent Player */}
      <div className="chromatic-thread" aria-hidden="true" />

      {/* Mobile Slim Interactive Progress Bar (< sm) */}
      <div
        onClick={handleScrub}
        className="relative h-1 w-full cursor-pointer bg-[var(--line-on-dark)] sm:hidden"
        aria-hidden="true"
      >
        <div
          className="h-full transition-[width] duration-150"
          style={{ width: `${progressPct}%`, backgroundColor: accentVar }}
        />
      </div>

      {/* Queue Popover */}
      {queueOpen && (
        <div className="border-b border-[var(--line-on-dark)] bg-[#0E0E0E]">
          <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-8">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--line-on-dark)] pb-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark)]">
                <span className="status-dot bg-[var(--accent-cobalt)]" />
                <span>
                  {t.player.playbackQueue} ({queue.length})
                </span>
              </div>
              <div className="flex items-center gap-4">
                {queue.length > 1 && (
                  <button
                    type="button"
                    onClick={clearQueue}
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)]"
                  >
                    {t.player.clearUpcoming}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setQueueOpen(false)}
                  aria-label="Close queue"
                  className="text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {queue.length === 0 ? (
              <p className="py-4 font-mono text-xs text-[var(--ink-on-dark-muted)]">
                {t.player.emptyQueue}
              </p>
            ) : (
              <ul className="max-h-56 divide-y divide-[var(--line-on-dark)] overflow-y-auto">
                {queue.map((item, idx) => {
                  const active = currentTrack?.id === item.id;
                  return (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => playTrack(item)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <span className="w-5 font-mono text-[10px] text-[var(--ink-on-dark-muted)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`status-dot ${
                            active
                              ? ACCENT_DOT_CLASS[item.accentColor]
                              : "bg-transparent border border-[var(--line-on-dark-strong)]"
                          }`}
                        />
                        <span className="truncate font-medium text-[var(--ink-on-dark)]">
                          {item.title}
                        </span>
                        <span className="hidden truncate font-mono text-[11px] text-[var(--ink-on-dark-muted)] sm:inline">
                          — {item.artist}
                        </span>
                      </button>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-[var(--ink-on-dark-muted)]">
                          {item.catalogRef}
                        </span>
                        {!active && (
                          <button
                            type="button"
                            onClick={() => removeFromQueue(item.id)}
                            aria-label={`Remove ${item.title} from queue`}
                            className="text-[var(--ink-on-dark-faint)] hover:text-[var(--ink-on-dark)]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Main Dock Bar */}
      <div className="mx-auto flex h-[var(--player-height)] max-w-[1440px] items-center justify-between gap-2.5 px-3 sm:gap-6 sm:px-8">
        {/* Left: Now Playing Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:max-w-[360px]">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden border border-[var(--line-on-dark)] bg-white p-0.5">
            {currentTrack ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={currentTrack.artworkUrl}
                alt={currentTrack.title}
                className={`h-full w-full object-contain ${
                  isPlaying ? "animate-vinyl-spin rounded-full scale-95" : ""
                }`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#141414]">
                <span className="h-4 w-4 rounded-full border border-[var(--line-on-dark-strong)]" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            {currentTrack ? (
              <>
                <div className="flex items-center gap-2">
                  <span
                    className={`status-dot ${ACCENT_DOT_CLASS[currentTrack.accentColor]}`}
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                    {currentTrack.catalogRef || "ARCHIVE"}
                  </span>
                  {currentTrack.sourceType === "soundcloud" && (
                    <span className="hidden items-center gap-1 border border-[var(--accent-emerald)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-on-dark)] sm:inline-flex">
                      {activeEngine === "soundcloud" ? "SC STREAM" : "SC ARCHIVE"}
                    </span>
                  )}
                </div>
                <p className="truncate text-sm font-medium tracking-tight text-[var(--ink-on-dark)]">
                  {currentTrack.title}{" "}
                  <span className="text-[var(--ink-on-dark-muted)]">
                    — {currentTrack.artist}
                  </span>
                </p>
              </>
            ) : (
              <button
                type="button"
                onClick={handleQuickStart}
                className="group text-left"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                  <span className="status-dot bg-[var(--accent-cobalt)]" />
                  <span>ANMUAR AUDIO DECK · READY</span>
                </div>
                <p className="truncate text-sm text-[var(--ink-on-dark)] transition group-hover:underline">
                  Play ANM-052 — Kairo &amp; Sora (Space)
                </p>
              </button>
            )}
          </div>
        </div>

        {/* Center: Transport + Interactive Scrubber */}
        <div className="flex shrink-0 flex-col items-center gap-1.5 sm:flex-1 sm:max-w-xl">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={prevTrack}
              disabled={!currentTrack || queue.length < 2}
              aria-label="Previous track"
              className="p-1 text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] disabled:opacity-30"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={currentTrack ? togglePlay : handleQuickStart}
              aria-label={isPlaying ? "Pause audio" : "Play audio"}
              className="flex h-8 w-8 items-center justify-center border border-[var(--line-on-dark-strong)] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]"
            >
              {isLoading ? (
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--accent-cobalt)]" />
              ) : isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={nextTrack}
              disabled={!currentTrack || queue.length < 2}
              aria-label="Next track"
              className="p-1 text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] disabled:opacity-30"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Scrubber Bar */}
          <div className="hidden w-full items-center gap-2.5 sm:flex">
            <span className="w-11 text-right font-mono text-xs tabular-nums text-[var(--ink-on-dark-muted)]">
              {formatDurationSeconds(currentTime)}
            </span>

            <div
              role="slider"
              tabIndex={0}
              aria-label="Audio progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onClick={handleScrub}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") seekTo(currentTime + 5);
                if (e.key === "ArrowLeft") seekTo(currentTime - 5);
              }}
              className="group relative flex h-4 flex-1 cursor-pointer items-center"
            >
              <div className="h-px w-full bg-[var(--line-on-dark-strong)]" />
              <div
                className="absolute left-0 h-[1.5px] transition-[width] duration-150"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: accentVar,
                }}
              />
              <div
                className="absolute h-2 w-2 -translate-x-1/2 rounded-full opacity-0 transition group-hover:opacity-100"
                style={{
                  left: `${progressPct}%`,
                  backgroundColor: accentVar,
                }}
              />
            </div>

            <span className="w-11 font-mono text-xs tabular-nums text-[var(--ink-on-dark-muted)]">
              {formatDurationSeconds(duration)}
            </span>
          </div>
        </div>

        {/* Right: Volume, External SC Link & Queue */}
        <div className="flex shrink-0 items-center justify-end gap-2 sm:w-[220px] sm:gap-3">
          {currentTrack?.soundcloudPermalink && (
            <a
              href={currentTrack.soundcloudPermalink}
              target="_blank"
              rel="noopener noreferrer"
              title="Open on SoundCloud"
              className="hidden items-center gap-1 border border-[var(--line-on-dark)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--accent-emerald)] hover:text-[var(--ink-on-dark)] lg:inline-flex"
            >
              <span>SC</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className="text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
            >
              {muted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={muted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="h-px w-16 cursor-pointer appearance-none bg-[var(--line-on-dark-strong)] accent-[#F4F3EF]"
            />
          </div>

          <button
            type="button"
            onClick={() => setQueueOpen((prev) => !prev)}
            aria-label="Toggle playback queue"
            className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition ${
              queueOpen
                ? "border-[var(--accent-cobalt)] text-[var(--ink-on-dark)]"
                : "border-[var(--line-on-dark)] text-[var(--ink-on-dark-muted)] hover:border-[var(--line-on-dark-strong)] hover:text-[var(--ink-on-dark)]"
            }`}
          >
            <ListMusic className="h-4 w-4" />
            <span className="hidden sm:inline">{t.player.queue}</span>
            <span>({queue.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (isPlaying) togglePlay();
              setQueueOpen(false);
              setDockDismissed(true);
            }}
            aria-label={t.player.minimize}
            title={t.player.minimize}
            className="p-1.5 text-[var(--ink-on-dark-faint)] transition hover:text-[var(--ink-on-dark)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
