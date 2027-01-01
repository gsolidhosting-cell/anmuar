"use client";

import React from "react";
import { Pause, Play, X } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { formatDurationSeconds } from "@/lib/format";

/**
 * Minimalist Persistent Bottom Audio Player (Charcoal #101010 + Pure White #FFFFFF):
 * - Completely hidden on initial page load (returns null until user clicks Play)
 * - Stays docked cleanly across all sections while browsing
 * - Clicking X stops playback completely and hides the player
 */
export function PersistentAudioPlayer() {
  const {
    currentTrack,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    togglePlay,
    stopPlayback,
    seekTo,
  } = useAudio();
  const { t } = useLocale();

  if (!currentTrack) return null;

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekTo(ratio * duration);
  };

  return (
    <aside
      aria-label="Audio Player"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#101010]/96 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-md"
    >
      {/* Mobile slim progress bar */}
      <div
        onClick={handleScrub}
        className="relative h-1 w-full cursor-pointer bg-white/15 sm:hidden"
        aria-hidden="true"
      >
        <div
          className="h-full bg-white transition-[width] duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="mx-auto flex h-[var(--player-height)] max-w-[1440px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-10">
        {/* Left: Cover Thumbnail + Artist & Track Title */}
        <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:max-w-[320px]">
          <div className="h-10 w-10 shrink-0 overflow-hidden bg-white p-0.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentTrack.artworkUrl}
              alt={currentTrack.title}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-white/65">
              {currentTrack.artist}
            </p>
            <p className="truncate text-sm font-medium text-white">
              {currentTrack.title}
            </p>
          </div>
        </div>

        {/* Center: Play/Pause + Clean Progress Bar + Elapsed/Total Time */}
        <div className="flex shrink-0 items-center gap-4 sm:flex-1 sm:max-w-xl">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? t.player.pause : t.player.play}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/35 text-white transition hover:border-white"
          >
            {isLoading ? (
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            ) : isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5" />
            )}
          </button>

          <div className="hidden flex-1 items-center gap-3 sm:flex">
            <span className="w-10 text-right font-mono text-[11px] tabular-nums text-white/65">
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
              <div className="h-px w-full bg-white/25" />
              <div
                className="absolute left-0 h-[1.5px] bg-white transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <span className="w-10 font-mono text-[11px] tabular-nums text-white/65">
              {formatDurationSeconds(duration)}
            </span>
          </div>
        </div>

        {/* Right: Mobile Time + Close Button (stops playback & hides player) */}
        <div className="flex shrink-0 items-center gap-3">
          <span className="font-mono text-[11px] tabular-nums text-white/65 sm:hidden">
            {formatDurationSeconds(currentTime)}
          </span>
          <button
            type="button"
            onClick={stopPlayback}
            aria-label={t.player.close}
            title={t.player.close}
            className="p-1.5 text-white/65 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
