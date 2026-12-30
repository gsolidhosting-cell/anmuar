"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import type {
  AudioTrack,
  EventDate,
  PartnerLogoItem,
  SiteSettings,
  SpaceProject,
} from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { formatDurationSeconds } from "@/lib/format";

interface SpacesSectionProps {
  spaces: SpaceProject[];
  partnerLogos: PartnerLogoItem[];
  eventDates: EventDate[];
  settings: SiteSettings;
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

function SoundCloudGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 15v-2" />
      <path d="M6 16v-5" />
      <path d="M9 16V9" />
      <path d="M12 16V8.5a4.5 4.5 0 0 1 7.6 2.1A3.2 3.2 0 0 1 18.8 16H12Z" />
    </svg>
  );
}

export function SpacesSection({
  spaces,
  partnerLogos,
  eventDates,
  settings,
}: SpacesSectionProps) {
  const { locale, t } = useLocale();
  const {
    currentTrack,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    playTrack,
    seekTo,
  } = useAudio();

  const [selectedId, setSelectedId] = useState<string>(spaces[0]?.id ?? "");
  const showcaseRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = Math.max(
    0,
    spaces.findIndex((s) => s.id === selectedId)
  );
  const activeSpace = spaces[activeIndex] ?? spaces[0];

  const getSpaceSoundCloudUrl = (sp: SpaceProject | undefined): string =>
    sp?.soundcloudUrl?.trim() || "";

  const toSpaceAudioTrack = (sp: SpaceProject): AudioTrack => ({
    id: `space-sc-${sp.id}`,
    sourceType: "soundcloud",
    title: locale === "es" ? sp.titleEs || sp.title : sp.title,
    artist: formatCityCountry(
      locale === "es" ? sp.locationEs || sp.location : sp.location,
      locale
    ),
    catalogRef: "SPACE",
    artworkUrl: sp.imageUrl,
    accentColor: sp.accentColor || "cobalt",
    durationSec: 0,
    srcUrl: getSpaceSoundCloudUrl(sp),
    soundcloudPermalink: getSpaceSoundCloudUrl(sp),
  });

  const playableSpaces = spaces.filter((sp) => Boolean(getSpaceSoundCloudUrl(sp)));

  const activeScUrl = getSpaceSoundCloudUrl(activeSpace);
  const activeTrackId = activeSpace ? `space-sc-${activeSpace.id}` : "";
  const isActiveLoaded = Boolean(activeTrackId) && currentTrack?.id === activeTrackId;
  const isActivePlaying = isActiveLoaded && isPlaying;
  const isActiveLoading = isActiveLoaded && isLoading;

  const displayCurrentSec = isActiveLoaded ? currentTime : 0;
  const displayDurationSec = isActiveLoaded ? duration : 0;
  const progressPct =
    displayDurationSec > 0
      ? Math.min(100, Math.max(0, (displayCurrentSec / displayDurationSec) * 100))
      : 0;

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

  const handlePlaySpace = (sp: SpaceProject) => {
    if (!getSpaceSoundCloudUrl(sp)) return;
    const queue = playableSpaces.map(toSpaceAudioTrack);
    const chosen = toSpaceAudioTrack(sp);
    playTrack(chosen, queue);
  };

  const handleSelectSpace = (sp: SpaceProject) => {
    setSelectedId(sp.id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        showcaseRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }
  };

  const handleStepSpace = (delta: -1 | 1) => {
    if (spaces.length < 2) return;
    const nextIdx = (activeIndex + delta + spaces.length) % spaces.length;
    const nextSp = spaces[nextIdx];
    setSelectedId(nextSp.id);
    if (isActivePlaying && getSpaceSoundCloudUrl(nextSp)) {
      handlePlaySpace(nextSp);
    }
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActiveLoaded || displayDurationSec <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekTo(ratio * displayDurationSec);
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

        {/* Marginalia-Style 2-Column Layout: Custom SoundCloud Player Card (Left) + Visual List (Right) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Marginalia-Style Custom Monochrome SoundCloud Player Card */}
          {activeSpace && (
            <div ref={showcaseRef} className="scroll-mt-24 lg:col-span-5">
              {/* Visual Artwork + Centered Square Play/Pause Button */}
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

                {activeScUrl && (
                  <button
                    type="button"
                    onClick={() => handlePlaySpace(activeSpace)}
                    aria-label={
                      isActivePlaying
                        ? `Pause ${activeSpace.title}`
                        : `Play ${activeSpace.title}`
                    }
                    style={{ outline: "none" }}
                    className="absolute inset-0 flex items-center justify-center bg-black/15 transition hover:bg-black/30 focus:outline-none"
                  >
                    <span className="flex h-14 w-14 items-center justify-center bg-[#0A0A0A]/88 text-[#F4F3EF] transition group-hover:scale-105">
                      {isActiveLoading ? (
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#F4F3EF]" />
                      ) : isActivePlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="ml-0.5 h-5 w-5" />
                      )}
                    </span>
                  </button>
                )}
              </div>

              {/* Fused Marginalia Player Strip */}
              <div className="border border-t-0 border-[var(--line-on-dark)] bg-[#111111] px-5 py-4">
                <h3 className="truncate text-base font-medium tracking-[-0.015em] text-[var(--ink-on-dark)]">
                  {locale === "es"
                    ? activeSpace.titleEs || activeSpace.title
                    : activeSpace.title}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--ink-on-dark-muted)]">
                  {formatCityCountry(
                    locale === "es"
                      ? activeSpace.locationEs || activeSpace.location
                      : activeSpace.location,
                    locale
                  )}
                </p>

                {/* Interactive Scrubbable Progress Bar + Thumb */}
                {activeScUrl && (
                  <div className="mt-4">
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Session progress"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(displayDurationSec)}
                      aria-valuenow={Math.round(displayCurrentSec)}
                      onClick={handleScrub}
                      onKeyDown={(e) => {
                        if (!isActiveLoaded) return;
                        if (e.key === "ArrowRight") seekTo(displayCurrentSec + 10);
                        if (e.key === "ArrowLeft") seekTo(displayCurrentSec - 10);
                      }}
                      className="group relative flex h-4 w-full cursor-pointer items-center"
                    >
                      <div className="h-[2px] w-full bg-white/15" />
                      <div
                        className="absolute left-0 h-[2px] bg-[#F4F3EF] transition-[width] duration-150"
                        style={{ width: `${progressPct}%` }}
                      />
                      <div
                        className="absolute h-3 w-3 -translate-x-1/2 rounded-full bg-[#F4F3EF] shadow-xs transition-[left] duration-150"
                        style={{ left: `${progressPct}%` }}
                      />
                    </div>

                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] tabular-nums text-[var(--ink-on-dark-muted)]">
                        {formatDurationSeconds(displayCurrentSec)} /{" "}
                        {displayDurationSec > 0
                          ? formatDurationSeconds(displayDurationSec)
                          : activeSpace.sessionDuration || "0:00"}
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleStepSpace(-1)}
                          aria-label="Previous space"
                          style={{ outline: "none" }}
                          className="p-1 text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] focus:outline-none"
                        >
                          <SkipBack className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStepSpace(1)}
                          aria-label="Next space"
                          style={{ outline: "none" }}
                          className="p-1 text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] focus:outline-none"
                        >
                          <SkipForward className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Marginalia-Style Clean "View on SoundCloud" Action Bar */}
              {activeScUrl && (
                <a
                  href={activeScUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 flex w-full items-center justify-center gap-2 border border-[var(--line-on-dark)] bg-[#0E0E0E] py-3 text-xs font-medium text-[var(--ink-on-dark)] transition hover:border-[var(--line-on-dark-strong)] hover:bg-[#141414]"
                >
                  <span>
                    {locale === "es" ? "Ver en SoundCloud" : "View on SoundCloud"}
                  </span>
                  <SoundCloudGlyph className="h-4 w-4" />
                </a>
              )}

              {/* Concise Editorial Description Below Player Card */}
              <div className="mt-5 space-y-2.5">
                <p className="text-justify text-sm leading-[1.7] text-[var(--ink-on-dark)]">
                  {locale === "es"
                    ? activeSpace.summaryEs || activeSpace.summary
                    : activeSpace.summary}
                </p>

                {(activeSpace.curatorialNotes ||
                  activeSpace.curatorialNotesEs) && (
                  <p className="text-justify text-sm leading-[1.7] text-[var(--ink-on-dark-muted)]">
                    {locale === "es"
                      ? activeSpace.curatorialNotesEs ||
                        activeSpace.curatorialNotes
                      : activeSpace.curatorialNotes}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* RIGHT: Marginalia-Style Ordered Visual Space List (Zero white focus box) */}
          <div className="lg:col-span-7">
            <div className="max-h-[600px] divide-y divide-[var(--line-on-dark)] overflow-y-auto border-y border-[var(--line-on-dark)] pr-1">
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
                const hasSc = Boolean(getSpaceSoundCloudUrl(space));
                const isRowPlaying =
                  isPlaying && currentTrack?.id === `space-sc-${space.id}`;

                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => handleSelectSpace(space)}
                    style={{ outline: "none" }}
                    className={`group flex w-full items-center justify-between gap-4 px-2 py-4 text-left transition duration-200 focus:outline-none ${
                      active
                        ? "bg-white/[0.03] text-[var(--ink-on-dark)]"
                        : "text-[var(--ink-on-dark-muted)] hover:bg-white/[0.02] hover:text-[var(--ink-on-dark)]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {/* Order Number */}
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

                      {/* Establishment Name + City, Country */}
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

                    {/* Right: Duration or Subtle Playing Indicator */}
                    <div className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums text-[var(--ink-on-dark-faint)]">
                      {isRowPlaying && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F4F3EF] animate-pulse" />
                      )}
                      {hasSc && space.sessionDuration && (
                        <span>{space.sessionDuration}</span>
                      )}
                    </div>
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
