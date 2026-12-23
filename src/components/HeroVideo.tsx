"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SiteSettings, VinylRecord } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";

interface HeroVideoProps {
  settings: SiteSettings;
  featuredRecord?: VinylRecord;
}

/**
 * Demo 01 — Pure Cinema Hero (Satya Recs minimal editorial restraint):
 * Full-bleed dark video reel, generous breathing space, whisper-clean controls,
 * single-line statement + direct entry to #records and instant A1 audio preview.
 */
export function HeroVideo({ settings, featuredRecord }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { playTrack, currentTrack, isPlaying } = useAudio();
  const { t } = useLocale();

  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoMuted, setVideoMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const hasVideo = Boolean(settings.heroVideoUrl);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setVideoPlaying(false);
        videoRef.current?.pause();
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!hasVideo || reducedMotion) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = videoMuted;
    if (videoPlaying) {
      vid.play().catch(() => {});
    }
  }, [hasVideo, reducedMotion, videoMuted, videoPlaying]);

  const toggleHeroPlayback = () => {
    const next = !videoPlaying;
    setVideoPlaying(next);
    if (videoRef.current) {
      if (next) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  const toggleHeroMute = () => {
    const next = !videoMuted;
    setVideoMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  const handlePlayFeatured = () => {
    if (!featuredRecord || featuredRecord.tracklist.length === 0) return;
    const queue = featuredRecord.tracklist.map((t) => ({
      id: t.id,
      sourceType: "direct" as const,
      title: `${t.position} — ${t.title}`,
      artist: featuredRecord.artist,
      catalogRef: featuredRecord.catalogNumber,
      artworkUrl: featuredRecord.coverUrl,
      accentColor: featuredRecord.accentColor,
      durationSec: t.durationSec,
      srcUrl: t.previewUrl,
    }));
    playTrack(queue[0], queue);
  };

  const isFeaturedPlaying =
    Boolean(featuredRecord) &&
    isPlaying &&
    currentTrack?.catalogRef === featuredRecord?.catalogNumber;

  return (
    <section
      id="hero"
      className="surface-dark relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[var(--nav-height)]"
    >
      {/* Full-bleed Cinema Video Layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {hasVideo ? (
          <video
            ref={videoRef}
            autoPlay={!reducedMotion}
            loop
            muted={videoMuted}
            playsInline
            preload="auto"
            poster={settings.heroPosterUrl}
            className="h-full w-full object-cover opacity-75"
          >
            <source src={settings.heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={settings.heroPosterUrl}
            alt=""
            aria-hidden="true"
            className={`h-full w-full object-cover opacity-75 ${
              reducedMotion
                ? ""
                : `animate-hero-cinema ${videoPlaying ? "" : "animate-hero-cinema-paused"}`
            }`}
          />
        )}
        {/* Minimal atmospheric vignette for AA text legibility without hiding the film */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/45 via-transparent to-[#0A0A0A]/92"
          aria-hidden="true"
        />
      </div>

      {/* Top Whisper Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-6 sm:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--ink-on-dark-muted)]">
          {t.hero.pillars}
        </p>

        <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]">
          <button
            type="button"
            onClick={toggleHeroPlayback}
            aria-label={videoPlaying ? t.hero.pause : t.hero.play}
            className="transition hover:text-[var(--ink-on-dark)]"
          >
            [ {videoPlaying ? t.hero.pause : t.hero.play} ]
          </button>
          {hasVideo && (
            <button
              type="button"
              onClick={toggleHeroMute}
              aria-label={videoMuted ? t.hero.soundOn : t.hero.soundOff}
              className="transition hover:text-[var(--ink-on-dark)]"
            >
              [ {videoMuted ? t.hero.soundOff : t.hero.soundOn} ]
            </button>
          )}
        </div>
      </div>

      {/* Bottom Pure Editorial Statement */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1440px] px-5 pb-12 pt-32 sm:px-10 sm:pb-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-light leading-[1.06] tracking-[-0.03em] text-[var(--ink-on-dark)] sm:text-6xl lg:text-[68px]">
              {t.hero.headline}
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--ink-on-dark-muted)] sm:text-base">
              {t.hero.subline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 font-mono text-xs uppercase tracking-[0.2em]">
            {featuredRecord && (
              <button
                type="button"
                onClick={handlePlayFeatured}
                className="inline-flex items-center gap-2.5 border-b border-[var(--line-on-dark-strong)] pb-1.5 text-[var(--ink-on-dark-muted)] transition hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-on-dark)]"
              >
                <span
                  className={`status-dot ${
                    isFeaturedPlaying
                      ? "bg-[var(--accent-emerald)] animate-live-dot"
                      : "bg-[var(--accent-cobalt)]"
                  }`}
                />
                <span>
                  {isFeaturedPlaying
                    ? `${t.hero.pausePrefix} ${featuredRecord.catalogNumber}`
                    : `${t.hero.listenPrefix} ${featuredRecord.catalogNumber}`}
                </span>
              </button>
            )}

            <Link
              href="#records"
              className="border-b border-[var(--accent-cobalt)] pb-1.5 text-[var(--ink-on-dark)] transition hover:opacity-80"
            >
              {t.hero.enterCatalogue}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
