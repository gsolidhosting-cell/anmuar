"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import type {
  EventDate,
  PartnerLogoItem,
  SiteSettings,
  SpaceProject,
} from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";

interface SpacesSectionProps {
  spaces: SpaceProject[];
  partnerLogos: PartnerLogoItem[];
  eventDates: EventDate[];
  settings: SiteSettings;
}

interface ResolvedAudioEmbed {
  provider: "spotify" | "soundcloud";
  providerLabel: string;
  embedUrl: string;
  externalUrl: string;
  height: number;
}

/**
 * Supports BOTH Spotify (playlist/album/track) AND SoundCloud (track/set/profile) URLs
 * so sessions play directly from Spotify or SoundCloud without hosting any audio files.
 */
function resolveSpaceEmbed(rawUrl: string | undefined): ResolvedAudioEmbed | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Spotify
  if (trimmed.includes("open.spotify.com")) {
    if (trimmed.includes("open.spotify.com/embed/")) {
      return {
        provider: "spotify",
        providerLabel: "Spotify",
        embedUrl: trimmed,
        externalUrl: trimmed.replace("/embed/", "/").split("?")[0],
        height: 152,
      };
    }
    const match = trimmed.match(
      /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|track)\/([a-zA-Z0-9]+)/
    );
    if (match) {
      return {
        provider: "spotify",
        providerLabel: "Spotify",
        embedUrl: `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`,
        externalUrl: trimmed,
        height: 152,
      };
    }
  }

  // SoundCloud
  if (trimmed.includes("soundcloud.com")) {
    const isWidget = trimmed.includes("w.soundcloud.com/player/");
    const embedUrl = isWidget
      ? trimmed
      : `https://w.soundcloud.com/player/?url=${encodeURIComponent(
          trimmed
        )}&color=%23141414&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;
    return {
      provider: "soundcloud",
      providerLabel: "SoundCloud",
      embedUrl,
      externalUrl: trimmed,
      height: 166,
    };
  }

  return null;
}

function formatCityCountry(rawLoc: string, locale: "en" | "es"): string {
  const clean = rawLoc.trim();
  if (!clean) return "";
  if (clean.includes(",")) return clean;
  if (clean.toLowerCase() === "madrid") {
    return locale === "es" ? "Madrid, España" : "Madrid, Spain";
  }
  return clean;
}

export function SpacesSection({
  spaces,
  partnerLogos,
  eventDates,
  settings,
}: SpacesSectionProps) {
  const { locale, t } = useLocale();
  const { isPlaying, pausePlayback } = useAudio();
  const [selectedId, setSelectedId] = useState<string>(spaces[0]?.id ?? "");
  const [playerOpenForId, setPlayerOpenForId] = useState<string | null>(null);
  const showcaseRef = useRef<HTMLDivElement | null>(null);

  const activeSpace = spaces.find((s) => s.id === selectedId) ?? spaces[0];
  const activeEmbed = resolveSpaceEmbed(activeSpace?.spotifyPlaylistUrl);
  const isPlayerOpen =
    Boolean(activeSpace) &&
    playerOpenForId === activeSpace.id &&
    Boolean(activeEmbed);

  // If bottom player starts playing, unmount any open Spotify/SoundCloud embed
  useEffect(() => {
    if (isPlaying && playerOpenForId) {
      setPlayerOpenForId(null);
    }
  }, [isPlaying, playerOpenForId]);

  const spaceIntro =
    locale === "es"
      ? settings.spaceIntroEs || settings.spaceIntroEn
      : settings.spaceIntroEn || settings.spaceIntroEs;

  // Very slow, calm, seamless circular right-to-left monochrome logo ribbon
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const firstSegmentRef = useRef<HTMLDivElement | null>(null);
  const marqueePausedRef = useRef(false);

  useEffect(() => {
    const track = marqueeTrackRef.current;
    const firstSegment = firstSegmentRef.current;
    if (!track || !firstSegment) return;

    let rafId = 0;
    let lastTime = performance.now();
    let x = 0;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!marqueePausedRef.current) {
        const segmentW = firstSegment.getBoundingClientRect().width;
        if (segmentW > 0) {
          const speed = window.innerWidth < 640 ? 18 : 20;
          x -= speed * dt;
          if (x <= -segmentW) {
            x += segmentW;
          }
          track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSelectSpace = (id: string) => {
    setSelectedId(id);
    if (playerOpenForId && playerOpenForId !== id) {
      setPlayerOpenForId(null);
    }
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        showcaseRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }
  };

  const handleToggleEmbed = () => {
    if (!activeSpace || !activeEmbed) return;
    if (playerOpenForId === activeSpace.id) {
      setPlayerOpenForId(null);
    } else {
      pausePlayback();
      setPlayerOpenForId(activeSpace.id);
    }
  };

  return (
    <section
      id="space"
      className="surface-dark overflow-x-clip border-t border-[var(--line-on-dark)] py-24 sm:py-32"
    >
      {/* Backwards-compatible anchor alias #spaces */}
      <span id="spaces" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Minimal Editorial Header */}
        <div className="mb-16 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]">
              {t.space.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-4xl">
              {t.space.headline}
            </h2>
          </div>
          {spaceIntro && (
            <p className="text-justify text-sm leading-[1.7] text-[var(--ink-on-dark-muted)] sm:text-[15px] lg:col-span-6">
              {spaceIntro}
            </p>
          )}
        </div>

        {/* Marginalia-Inspired 2-Column Layout: Active Player Showcase (Left) + Visual Index List (Right) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Active Space Card + On-Demand Spotify / SoundCloud Embed */}
          {activeSpace && (
            <div
              ref={showcaseRef}
              className="scroll-mt-24 space-y-5 lg:col-span-5"
            >
              {/* Clean Visual Cover with Discreet Centered Play Trigger */}
              <div className="group relative aspect-square w-full overflow-hidden bg-[#121212]">
                {activeSpace.videoUrl ? (
                  <video
                    key={activeSpace.videoUrl}
                    src={activeSpace.videoUrl}
                    poster={activeSpace.imageUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={activeSpace.imageUrl}
                    alt={activeSpace.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
                  />
                )}

                {activeEmbed && !isPlayerOpen && (
                  <button
                    type="button"
                    onClick={handleToggleEmbed}
                    aria-label={`${t.space.hearRoom} — ${activeSpace.title}`}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/35 focus:outline-none"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0A0A0A]/85 text-[#F4F3EF] backdrop-blur-xs transition group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5" />
                    </span>
                  </button>
                )}
              </div>

              {/* Active Venue Metadata & Brief Editorial Description */}
              <div className="border-t border-[var(--line-on-dark)] pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium tracking-[-0.015em] text-[var(--ink-on-dark)]">
                      {locale === "es"
                        ? activeSpace.titleEs || activeSpace.title
                        : activeSpace.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--ink-on-dark-faint)]">
                      {formatCityCountry(
                        locale === "es"
                          ? activeSpace.locationEs || activeSpace.location
                          : activeSpace.location,
                        locale
                      )}
                    </p>
                  </div>

                  {activeEmbed && (
                    <button
                      type="button"
                      onClick={handleToggleEmbed}
                      className="inline-flex shrink-0 items-center gap-1.5 border-b border-[var(--line-on-dark-strong)] pb-0.5 text-xs font-medium text-[var(--ink-on-dark)] transition hover:border-[var(--ink-on-dark)] hover:opacity-75 focus:outline-none"
                    >
                      {isPlayerOpen ? (
                        <>
                          <X className="h-3.5 w-3.5" />
                          <span>{t.space.hideRoom}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" />
                          <span>{t.space.hearRoom}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* On-Demand Integrated Spotify / SoundCloud Embed */}
                {isPlayerOpen && activeEmbed && (
                  <div className="mt-5 overflow-hidden border border-[var(--line-on-dark)] bg-[#111111]">
                    <iframe
                      title={`${activeSpace.title} — ${activeEmbed.providerLabel}`}
                      src={activeEmbed.embedUrl}
                      width="100%"
                      height={activeEmbed.height}
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="block w-full"
                    />
                  </div>
                )}

                <p className="mt-4 text-justify text-sm leading-[1.7] text-[var(--ink-on-dark)]">
                  {locale === "es"
                    ? activeSpace.summaryEs || activeSpace.summary
                    : activeSpace.summary}
                </p>

                {(activeSpace.curatorialNotes ||
                  activeSpace.curatorialNotesEs) && (
                  <p className="mt-2.5 text-justify text-sm leading-[1.7] text-[var(--ink-on-dark-muted)]">
                    {locale === "es"
                      ? activeSpace.curatorialNotesEs ||
                        activeSpace.curatorialNotes
                      : activeSpace.curatorialNotes}
                  </p>
                )}

                {/* Marginalia-Style Clean External Platform Link */}
                {activeEmbed && (
                  <a
                    href={activeEmbed.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex w-full items-center justify-center gap-2 border border-[var(--line-on-dark)] py-2.5 text-xs text-[var(--ink-on-dark-muted)] transition hover:border-[var(--line-on-dark-strong)] hover:text-[var(--ink-on-dark)]"
                  >
                    <span>
                      {locale === "es"
                        ? `Escuchar en ${activeEmbed.providerLabel}`
                        : `Listen on ${activeEmbed.providerLabel}`}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* RIGHT: Marginalia-Inspired Visual, Ordered Space List (Zero white focus boxes) */}
          <div className="lg:col-span-7">
            <div className="max-h-[580px] divide-y divide-[var(--line-on-dark)] overflow-y-auto border-y border-[var(--line-on-dark)] pr-1">
              {spaces.map((space, idx) => {
                const active = space.id === activeSpace?.id;
                const title =
                  locale === "es" ? space.titleEs || space.title : space.title;
                const loc = formatCityCountry(
                  locale === "es"
                    ? space.locationEs || space.location
                    : space.location,
                  locale
                );
                const rowEmbed = resolveSpaceEmbed(space.spotifyPlaylistUrl);

                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => handleSelectSpace(space.id)}
                    style={{ outline: "none" }}
                    className={`group flex w-full items-center justify-between gap-4 px-2 py-4 text-left transition duration-200 focus:outline-none ${
                      active
                        ? "bg-white/[0.03] text-[var(--ink-on-dark)]"
                        : "text-[var(--ink-on-dark-muted)] hover:bg-white/[0.02] hover:text-[var(--ink-on-dark)]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {/* Quiet Order Index */}
                      <span
                        className={`w-6 shrink-0 font-mono text-xs tabular-nums transition ${
                          active
                            ? "text-[var(--ink-on-dark)]"
                            : "text-[var(--ink-on-dark-faint)]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      {/* Square Thumbnail */}
                      <div className="h-12 w-12 shrink-0 overflow-hidden bg-[#141414]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={space.imageUrl}
                          alt=""
                          loading="lazy"
                          className={`h-full w-full object-cover transition duration-300 ${
                            active
                              ? "opacity-100"
                              : "opacity-65 group-hover:opacity-95"
                          }`}
                        />
                      </div>

                      {/* Establishment Name + City, Country ONLY */}
                      <div className="min-w-0">
                        <p
                          className={`truncate text-base tracking-[-0.015em] ${
                            active ? "font-medium" : "font-normal"
                          }`}
                        >
                          {title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[var(--ink-on-dark-faint)]">
                          {loc}
                        </p>
                      </div>
                    </div>

                    {/* Subtle Session Indicator (Spotify / SoundCloud) */}
                    {rowEmbed && (
                      <span
                        className={`hidden shrink-0 font-mono text-[11px] transition sm:inline ${
                          active
                            ? "text-[var(--ink-on-dark-muted)]"
                            : "text-[var(--ink-on-dark-faint)] group-hover:text-[var(--ink-on-dark-muted)]"
                        }`}
                      >
                        {rowEmbed.providerLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Discreet Closing Block: Selected Collaborations */}
        {partnerLogos.length > 0 && (
          <div className="mt-24 border-t border-white/[0.08] pt-12">
            <p className="mb-9 text-center text-[10px] uppercase tracking-[0.22em] text-[var(--ink-on-dark-faint)]">
              {t.space.collaborationsTitle}
            </p>

            <div
              onMouseEnter={() => {
                marqueePausedRef.current = true;
              }}
              onMouseLeave={() => {
                marqueePausedRef.current = false;
              }}
              onTouchStart={() => {
                marqueePausedRef.current = true;
              }}
              onTouchEnd={() => {
                marqueePausedRef.current = false;
              }}
              className="relative w-full overflow-hidden py-2"
            >
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0A0A0A] to-transparent sm:w-28"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0A0A0A] to-transparent sm:w-28"
                aria-hidden="true"
              />

              <div
                ref={marqueeTrackRef}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "nowrap",
                  alignItems: "center",
                  width: "max-content",
                  willChange: "transform",
                }}
              >
                {[0, 1].map((segIdx) => (
                  <div
                    key={segIdx}
                    ref={segIdx === 0 ? firstSegmentRef : undefined}
                    aria-hidden={segIdx === 1}
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "nowrap",
                      alignItems: "center",
                      flexShrink: 0,
                      gap: "clamp(3.75rem, 6.5vw, 6.5rem)",
                      paddingRight: "clamp(3.75rem, 6.5vw, 6.5rem)",
                    }}
                  >
                    {partnerLogos.map((logo) => (
                      <a
                        key={`${segIdx}-${logo.id ?? logo.name}`}
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={segIdx === 1 ? -1 : 0}
                        title={logo.name}
                        aria-label={logo.name}
                        className="flex shrink-0 items-center justify-center opacity-50 transition duration-300 hover:opacity-95"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={logo.src}
                          alt={segIdx === 0 ? logo.name : ""}
                          loading="eager"
                          className={`${logo.heightClass} w-auto max-w-[108px] object-contain grayscale opacity-90 sm:max-w-[132px]`}
                        />
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Future-Ready Upcoming Sessions (Hidden by default per client brief) */}
        {settings.showUpcomingDates && eventDates.length > 0 && (
          <div className="mt-20 border-t border-[var(--line-on-dark)] pt-14">
            <p className="mb-6 text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]">
              {t.space.datesTitle}
            </p>
            <ul className="divide-y divide-[var(--line-on-dark)] border-y border-[var(--line-on-dark)]">
              {eventDates.map((ev) => (
                <li
                  key={ev.id}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                    <span className="font-mono text-xs text-[var(--ink-on-dark-muted)]">
                      {ev.date}
                    </span>
                    <span className="text-sm text-[var(--ink-on-dark)]">
                      {ev.title}
                    </span>
                    <span className="text-xs text-[var(--ink-on-dark-faint)]">
                      {ev.venue} · {ev.city}
                    </span>
                  </div>
                  <a
                    href={ev.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                  >
                    <span>{t.space.datesCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
