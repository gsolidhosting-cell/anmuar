"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { SiteSettings, VinylRecord } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";

interface HeroVideoProps {
  settings: SiteSettings;
  featuredRecord?: VinylRecord;
}

export function HeroVideo({ settings, featuredRecord }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { playTrack, currentTrack, isPlaying } = useAudio();

  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoMuted, setVideoMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const hasExternalVideo = Boolean(settings.heroVideoUrl);

  // Respect prefers-reduced-motion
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

  // Ensure reliable muted autoplay for the full-bleed hero video
  useEffect(() => {
    if (!hasExternalVideo || reducedMotion) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = videoMuted;
    if (videoPlaying) {
      vid.play().catch(() => {});
    }
  }, [hasExternalVideo, reducedMotion, videoMuted, videoPlaying]);

  // Cinematic low-weight generative monochrome film canvas when external MP4 is absent
  useEffect(() => {
    if (hasExternalVideo) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(canvas.clientWidth * dpr);
      canvas.height = Math.floor(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const renderFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.58;
      const cy = h * 0.48;
      const baseR = Math.min(w, h) * 0.34;

      // Subtle atmospheric radial shimmer over the 35mm cinema still
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseR * 1.9);
      grad.addColorStop(0, "rgba(30, 79, 255, 0.08)");
      grad.addColorStop(0.55, "rgba(194, 69, 182, 0.03)");
      grad.addColorStop(1, "rgba(8, 8, 8, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Delicate concentric 1px orbital hairlines over the dark photography
      const accentStrokes = [
        "rgba(244, 243, 239, 0.14)",
        "rgba(30, 79, 255, 0.34)",
        "rgba(244, 243, 239, 0.09)",
        "rgba(194, 69, 182, 0.22)",
      ];

      for (let i = 0; i < accentStrokes.length; i++) {
        const r = baseR * (0.5 + i * 0.19) + Math.sin(phase * 0.75 + i * 0.9) * 7;
        const ox = Math.cos(phase * 0.4 + i * 1.1) * (8 + i * 2);
        const oy = Math.sin(phase * 0.32 + i * 0.7) * (6 + i * 1.5);

        ctx.beginPath();
        ctx.arc(cx + ox, cy + oy, Math.max(20, r), 0, Math.PI * 2);
        ctx.strokeStyle = accentStrokes[i];
        ctx.lineWidth = i === 1 ? 1.1 : 0.8;
        ctx.stroke();
      }

      // Fine horizon meridian line
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.strokeStyle = "rgba(244, 243, 239, 0.07)";
      ctx.lineWidth = 0.75;
      ctx.stroke();

      if (videoPlaying && !reducedMotion) {
        phase += 0.008;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [hasExternalVideo, videoPlaying, reducedMotion]);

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
      className="surface-dark relative flex min-h-[calc(100svh-var(--player-height))] flex-col justify-between overflow-hidden pt-[var(--nav-height)]"
    >
      {/* Full-bleed Visual Layer: Video (with poster) or Ambient Generative Canvas */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {hasExternalVideo ? (
          <video
            ref={videoRef}
            autoPlay={!reducedMotion}
            loop
            muted={videoMuted}
            playsInline
            preload="auto"
            poster={settings.heroPosterUrl}
            className="h-full w-full object-cover opacity-65"
          >
            <source src={settings.heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <>
            {/* Cinematic 35mm Film Still with Ken Burns slow-drift reel */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={settings.heroPosterUrl}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover opacity-75 ${
                reducedMotion
                  ? ""
                  : `animate-hero-cinema ${videoPlaying ? "" : "animate-hero-cinema-paused"}`
              }`}
            />
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            />
          </>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/55 via-[#0A0A0A]/25 to-[#0A0A0A]"
          aria-hidden="true"
        />
      </div>

      {/* Top Metadata Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[var(--line-on-dark)] px-4 py-4 sm:px-8">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)]">
          <span className="status-dot bg-[var(--accent-cobalt)]" />
          <span>Animals · Music · Art</span>
          <span className="hidden text-[var(--ink-on-dark-faint)] sm:inline">/</span>
          <span className="hidden sm:inline">{settings.location}</span>
        </div>

        {/* Hero Film Controls (Play/Pause + Mute/Unmute) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleHeroPlayback}
            aria-label={videoPlaying ? "Pause hero film" : "Play hero film"}
            className="inline-flex items-center gap-1.5 border border-[var(--line-on-dark)] bg-[#0A0A0A]/70 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)] backdrop-blur-sm transition hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-on-dark)]"
          >
            {videoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{videoPlaying ? "Reel On" : "Reel Paused"}</span>
          </button>

          {hasExternalVideo && (
            <button
              type="button"
              onClick={toggleHeroMute}
              aria-label={videoMuted ? "Unmute hero video" : "Mute hero video"}
              className="inline-flex items-center gap-1.5 border border-[var(--line-on-dark)] bg-[#0A0A0A]/70 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)] backdrop-blur-sm transition hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-on-dark)]"
            >
              {videoMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{videoMuted ? "Muted" : "Sound"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Editorial Centerpiece */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-7 flex flex-wrap items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/artworks/logo-light.png"
                alt="anmuar"
                className="h-10 w-auto object-contain sm:h-12"
              />
              <span className="h-px w-8 bg-[var(--line-on-dark-strong)]" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
                INDEX 00 / SOUND &amp; ART PLATFORM
              </p>
            </div>
            <h1 className="max-w-3xl text-5xl font-light leading-[1.03] tracking-[-0.03em] text-[var(--ink-on-dark)] sm:text-6xl lg:text-[78px]">
              Resonance, stillness, and physical archive.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--ink-on-dark-muted)] sm:text-lg">
              {settings.manifesto}
            </p>

            {/* Primary Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <Link
                href="#records"
                className="inline-flex items-center gap-2.5 border border-[var(--line-on-dark-strong)] bg-[#0A0A0A]/80 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]"
              >
                <span>Enter Vinyl Catalogue</span>
                <ArrowDownRight className="h-4 w-4" />
              </Link>

              <Link
                href="#records-soundcloud"
                className="inline-flex items-center gap-2.5 border border-[var(--line-on-dark)] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--accent-emerald)] hover:text-[var(--ink-on-dark)]"
              >
                <span className="status-dot bg-[var(--accent-emerald)]" />
                <span>SoundCloud Archive</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Latest Release Quick-Listen Card */}
          {featuredRecord && (
            <div className="lg:col-span-4">
              <div className="border border-[var(--line-on-dark)] bg-[#0D0D0D]/90 p-6 backdrop-blur-md transition hover:border-[var(--accent-cobalt)]">
                <div className="mb-4 flex items-center justify-between border-b border-[var(--line-on-dark)] pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]">
                  <span className="flex items-center gap-2">
                    <span className="status-dot bg-[var(--accent-ochre)]" />
                    <span>Latest Release</span>
                  </span>
                  <span>{featuredRecord.catalogNumber}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-24 w-24 shrink-0 overflow-hidden border border-[var(--line-on-dark)] bg-white p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={featuredRecord.coverUrl}
                      alt={`${featuredRecord.artist} — ${featuredRecord.title}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)]">
                      {featuredRecord.formatLabel}
                    </p>
                    <h2 className="mt-1 truncate text-lg font-medium text-[var(--ink-on-dark)]">
                      {featuredRecord.title}
                    </h2>
                    <p className="truncate text-sm text-[var(--ink-on-dark-muted)]">
                      {featuredRecord.artist}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--line-on-dark)] pt-4">
                  <button
                    type="button"
                    onClick={handlePlayFeatured}
                    className="inline-flex items-center gap-2 border border-[var(--line-on-dark-strong)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]"
                  >
                    {isFeaturedPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause Cut</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Pre-Listen A1</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="#records"
                    className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--ink-on-dark-muted)] underline-offset-4 transition hover:text-[var(--ink-on-dark)] hover:underline"
                  >
                    Inspect →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Anchor Index Strip */}
      <div className="relative z-10 border-t border-[var(--line-on-dark)] bg-[#0A0A0A]/80">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[var(--line-on-dark)] sm:grid-cols-5 sm:divide-y-0">
          {[
            { num: "01", label: "Records", sub: "Vinyl & SoundCloud", href: "#records", dot: "bg-[var(--accent-cobalt)]" },
            { num: "02", label: "Spaces", sub: "Acoustic Curation", href: "#spaces", dot: "bg-[var(--accent-magenta)]" },
            { num: "03", label: "Studio", sub: "Sonic Direction", href: "#studio", dot: "bg-[var(--accent-ochre)]" },
            { num: "04", label: "Care", sub: "Vinyl & Stewardship", href: "#care", dot: "bg-[var(--accent-emerald)]" },
            { num: "05", label: "Contact", sub: "Booking & Desk", href: "#contact", dot: "bg-[var(--accent-crimson)]" },
          ].map((item, idx) => (
            <Link
              key={item.num}
              href={item.href}
              className={`group flex items-center justify-between px-4 py-3.5 transition hover:bg-[#121212] sm:px-6 ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark)]">
                  <span className="text-[var(--ink-on-dark-faint)]">{item.num}</span>
                  <span>{item.label}</span>
                </div>
                <p className="mt-1 hidden font-mono text-[11px] text-[var(--ink-on-dark-muted)] sm:block">
                  {item.sub}
                </p>
              </div>
              <span className={`status-dot ${item.dot} opacity-50 transition group-hover:opacity-100`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
