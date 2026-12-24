"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import type { EventDate, PartnerLogoItem, SpaceProject } from "@/types/anmuar";
import { ACCENT_DOT_CLASS } from "@/lib/accents";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { ES_SPACE_COPY } from "@/lib/i18n";

interface SpacesSectionProps {
  spaces: SpaceProject[];
  partnerLogos: PartnerLogoItem[];
  eventDates: EventDate[];
}

export function SpacesSection({
  spaces,
  partnerLogos,
  eventDates,
}: SpacesSectionProps) {
  const { locale, t } = useLocale();
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const [selectedId, setSelectedId] = useState<string>(spaces[0]?.id ?? "");
  const activeSpace = spaces.find((s) => s.id === selectedId) ?? spaces[0];
  const activeEs =
    locale === "es" && activeSpace ? ES_SPACE_COPY[activeSpace.id] : undefined;

  // 60fps seamless circular right-to-left logo loop (strict single horizontal row)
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
          const speed = window.innerWidth < 640 ? 44 : 56; // px/sec right -> left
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

  const activeMoodId = activeSpace ? `space-mood-${activeSpace.id}` : "";
  const isMoodPlaying = Boolean(activeMoodId) && currentTrack?.id === activeMoodId && isPlaying;

  const handlePlayMood = () => {
    if (!activeSpace?.moodAudio) return;
    playTrack({
      id: activeMoodId,
      sourceType: "direct",
      title: activeSpace.moodAudio.title,
      artist: `ANMUAR Spaces · ${activeSpace.title}`,
      catalogRef: activeSpace.code,
      artworkUrl: activeSpace.imageUrl,
      accentColor: activeSpace.accentColor,
      durationSec: activeSpace.moodAudio.durationSec,
      srcUrl: activeSpace.moodAudio.url,
    });
  };

  return (
    <section
      id="spaces"
      className="surface-dark overflow-x-clip border-t border-[var(--line-on-dark)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Minimal Editorial Header */}
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
              <span className="status-dot bg-[var(--accent-magenta)]" />
              <span>{t.spaces.eyebrow}</span>
            </p>
            <h2 className="mt-3 text-4xl font-light tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl">
              {t.spaces.headline}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)] lg:col-span-5">
            {t.spaces.intro}
          </p>
        </div>

        {/* Pure Editorial Split: Index List (6 cols) + Active Plate & Mood Audio (6 cols) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: 1px Hairline Index */}
          <div className="divide-y divide-[var(--line-on-dark)] border-y border-[var(--line-on-dark)] lg:col-span-6">
            {spaces.map((space) => {
              const active = space.id === activeSpace?.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setSelectedId(space.id)}
                  className={`group flex w-full items-center justify-between gap-4 py-6 text-left transition ${
                    active
                      ? "text-[var(--ink-on-dark)]"
                      : "text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`status-dot transition ${
                        active
                          ? ACCENT_DOT_CLASS[space.accentColor]
                          : "bg-[var(--line-on-dark-strong)] group-hover:bg-[var(--ink-on-dark-muted)]"
                      }`}
                    />
                    <span className="shrink-0 font-mono text-xs tracking-[0.16em]">
                      {space.code}
                    </span>
                    <span className="truncate text-lg font-light tracking-tight">
                      {locale === "es"
                        ? space.titleEs || ES_SPACE_COPY[space.id]?.title || space.title
                        : space.title}
                    </span>
                  </div>
                  <div className="hidden shrink-0 items-center gap-5 font-mono text-xs text-[var(--ink-on-dark-faint)] sm:flex">
                    <span>{space.location}</span>
                    <span>{space.year}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Clean Active Dossier + Hear the Room */}
          {activeSpace && (
            <div className="space-y-6 lg:col-span-6">
              <div className="overflow-hidden bg-[#111111]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSpace.imageUrl}
                  alt={`${activeSpace.code} — ${activeSpace.title}`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                  <span>{activeSpace.venue}</span>
                  {activeSpace.moodAudio && (
                    <button
                      type="button"
                      onClick={handlePlayMood}
                      className="inline-flex items-center gap-2 border-b border-[var(--accent-cobalt)] pb-0.5 text-[var(--ink-on-dark)] transition hover:opacity-75"
                    >
                      {isMoodPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {isMoodPlaying ? t.spaces.pauseRoom : t.spaces.hearRoom}
                      </span>
                    </button>
                  )}
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ink-on-dark)]">
                  {locale === "es"
                    ? activeSpace.summaryEs || activeEs?.summary || activeSpace.summary
                    : activeSpace.summary}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {locale === "es"
                    ? activeSpace.curatorialNotesEs ||
                      activeEs?.curatorialNotes ||
                      activeSpace.curatorialNotes
                    : activeSpace.curatorialNotes}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-[var(--line-on-dark)] pt-5 font-mono text-xs">
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.spaces.specSystem}
                  </dt>
                  <dd className="mt-1 text-[var(--ink-on-dark)]">
                    {activeSpace.specs.acousticSystem}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.spaces.specArray}
                  </dt>
                  <dd className="mt-1 text-[var(--ink-on-dark)]">
                    {activeSpace.specs.channels}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.spaces.specCycle}
                  </dt>
                  <dd className="mt-1 text-[var(--ink-on-dark)]">
                    {activeSpace.specs.programCycle}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.spaces.specEnvelope}
                  </dt>
                  <dd className="mt-1 text-[var(--ink-on-dark)]">
                    {activeSpace.specs.surfaceArea}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        {/* Authentic Selected Collaborations — Seamless Circular Right-to-Left Logo Loop */}
        <div className="mt-20 border-y border-[var(--line-on-dark)] py-16 sm:py-20">
          <p className="mb-12 text-center font-mono text-xs uppercase tracking-[0.26em] text-[var(--ink-on-dark-muted)] sm:mb-14">
            {t.spaces.collaborationsTitle}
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
            className="relative w-full overflow-hidden py-3"
          >
            {/* Soft matte-black edge fades (desktop & mobile) */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent sm:w-28"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent sm:w-28"
              aria-hidden="true"
            />

            {/* Single horizontal inline-flex ribbon containing seamless loop segments */}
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
                    gap: "clamp(3rem, 5.5vw, 5.5rem)",
                    paddingRight: "clamp(3rem, 5.5vw, 5.5rem)",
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
                      className="flex shrink-0 items-center justify-center opacity-60 transition duration-300 hover:opacity-100"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={segIdx === 0 ? logo.name : ""}
                        loading="eager"
                        className={`${logo.heightClass} w-auto max-w-[140px] object-contain sm:max-w-[180px]`}
                      />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Minimalist Upcoming Sessions & Showcases Agenda */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
              <span className="status-dot bg-[var(--accent-crimson)]" />
              <span>{t.spaces.datesTitle}</span>
            </p>
          </div>

          <ul className="divide-y divide-[var(--line-on-dark)] border-y border-[var(--line-on-dark)]">
            {eventDates.map((ev) => (
              <li
                key={ev.id}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-on-dark-muted)]">
                    {ev.date}
                  </span>
                  <span className="text-base font-light text-[var(--ink-on-dark)]">
                    {ev.title}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-on-dark-faint)]">
                    {ev.venue} · {ev.city}
                  </span>
                </div>

                <a
                  href={ev.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 self-start font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] sm:self-auto"
                >
                  <span>{t.spaces.datesCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
