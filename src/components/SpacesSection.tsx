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

/**
 * Converts a normal Spotify playlist/album/track URL into a clean compact embed URL.
 */
function toSpotifyEmbedUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.includes("open.spotify.com/embed/")) return trimmed;
  const match = trimmed.match(
    /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|track)\/([a-zA-Z0-9]+)/
  );
  if (!match) return null;
  return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
}

function formatCityCountry(
  rawLoc: string,
  locale: "en" | "es"
): string {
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
  const [spotifyOpenForId, setSpotifyOpenForId] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);

  const activeSpace = spaces.find((s) => s.id === selectedId) ?? spaces[0];
  const activeSpotifyEmbed = toSpotifyEmbedUrl(activeSpace?.spotifyPlaylistUrl);
  const isSpotifyActive =
    Boolean(activeSpace) && spotifyOpenForId === activeSpace.id && Boolean(activeSpotifyEmbed);

  // If user starts playing a track in #records, unmount any open Spotify embed
  // so two audio sources can never play simultaneously.
  useEffect(() => {
    if (isPlaying && spotifyOpenForId) {
      setSpotifyOpenForId(null);
    }
  }, [isPlaying, spotifyOpenForId]);

  const spaceIntro =
    locale === "es"
      ? settings.spaceIntroEs || settings.spaceIntroEn
      : settings.spaceIntroEn || settings.spaceIntroEs;

  // Slow, calm, seamless circular right-to-left monochrome logo ribbon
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
          // Very slow, calm, fluid horizontal movement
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
    // Unload any previously mounted Spotify embed so only one can exist at a time
    if (spotifyOpenForId && spotifyOpenForId !== id) {
      setSpotifyOpenForId(null);
    }
    // On mobile / stacked layout, gently bring the opened establishment into view
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  };

  const handleToggleSpotify = () => {
    if (!activeSpace) return;
    if (spotifyOpenForId === activeSpace.id) {
      setSpotifyOpenForId(null);
    } else {
      // Prevent simultaneous playback with the bottom ANMUAR player
      pausePlayback();
      setSpotifyOpenForId(activeSpace.id);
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

        {/* Clean Split: Venue Index (Left) + Inline Venue Feature (Right) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Minimalist Establishment List (Name + City, Country ONLY) */}
          <div className="divide-y divide-[var(--line-on-dark)] border-y border-[var(--line-on-dark)] lg:col-span-5">
            {spaces.map((space) => {
              const active = space.id === activeSpace?.id;
              const title =
                locale === "es" ? space.titleEs || space.title : space.title;
              const loc = formatCityCountry(
                locale === "es"
                  ? space.locationEs || space.location
                  : space.location,
                locale
              );

              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => handleSelectSpace(space.id)}
                  className={`group flex w-full flex-col border-l py-5 text-left transition ${
                    active
                      ? "border-[var(--ink-on-dark)] pl-4 text-[var(--ink-on-dark)]"
                      : "border-transparent pl-0 text-[var(--ink-on-dark-muted)] hover:pl-2 hover:text-[var(--ink-on-dark)]"
                  }`}
                >
                  <span
                    className={`text-lg tracking-[-0.015em] ${
                      active ? "font-medium" : "font-normal"
                    }`}
                  >
                    {title}
                  </span>
                  <span className="mt-1 text-xs text-[var(--ink-on-dark-faint)]">
                    {loc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Venue Feature */}
          {activeSpace && (
            <div ref={detailRef} className="space-y-6 scroll-mt-24 lg:col-span-7">
              <div className="overflow-hidden bg-[#121212]">
                {activeSpace.videoUrl ? (
                  <video
                    key={activeSpace.videoUrl}
                    src={activeSpace.videoUrl}
                    poster={activeSpace.imageUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={activeSpace.imageUrl}
                    alt={activeSpace.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                )}
              </div>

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

                <p className="mt-5 text-justify text-sm leading-[1.7] text-[var(--ink-on-dark)] sm:text-[15px]">
                  {locale === "es"
                    ? activeSpace.summaryEs || activeSpace.summary
                    : activeSpace.summary}
                </p>

                {(activeSpace.curatorialNotes || activeSpace.curatorialNotesEs) && (
                  <p className="mt-3 text-justify text-sm leading-[1.7] text-[var(--ink-on-dark-muted)]">
                    {locale === "es"
                      ? activeSpace.curatorialNotesEs ||
                        activeSpace.curatorialNotes
                      : activeSpace.curatorialNotes}
                  </p>
                )}

                {/* On-Demand Spotify Playlist Sample (loaded ONLY when requested) */}
                {activeSpotifyEmbed && (
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleToggleSpotify}
                      className="inline-flex items-center gap-2 border-b border-[var(--line-on-dark-strong)] pb-1 text-xs font-medium text-[var(--ink-on-dark)] transition hover:border-[var(--ink-on-dark)] hover:opacity-80"
                    >
                      {isSpotifyActive ? (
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

                    {isSpotifyActive && (
                      <div className="mt-4 overflow-hidden border border-[var(--line-on-dark)] bg-[#0E0E0E]">
                        <iframe
                          title={`${activeSpace.title} Spotify playlist`}
                          src={activeSpotifyEmbed}
                          width="100%"
                          height="152"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          className="block w-full"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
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
