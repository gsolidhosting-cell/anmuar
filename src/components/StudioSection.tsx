"use client";

import React from "react";
import { Pause, Play } from "lucide-react";
import type { StudioProject } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";
import { ACCENT_DOT_CLASS } from "@/lib/accents";
import { ES_STUDIO_COPY } from "@/lib/i18n";

interface StudioSectionProps {
  projects: StudioProject[];
}

export function StudioSection({ projects }: StudioSectionProps) {
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const { locale, t } = useLocale();

  const handlePlayExcerpt = (project: StudioProject) => {
    if (!project.audioExcerpt) return;
    playTrack({
      id: `studio-${project.id}`,
      sourceType: "direct",
      title: project.audioExcerpt.title,
      artist: `ANMUAR Studio × ${project.client}`,
      catalogRef: project.code,
      artworkUrl: project.imageUrl,
      accentColor: project.accentColor,
      durationSec: project.audioExcerpt.durationSec,
      srcUrl: project.audioExcerpt.url,
    });
  };

  return (
    <section
      id="studio"
      className="surface-dark border-t border-[var(--line-on-dark)] bg-[#0C0C0C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Header */}
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
              <span className="status-dot bg-[var(--accent-ochre)]" />
              <span>{t.studio.eyebrow}</span>
            </p>
            <h2 className="mt-3 text-4xl font-light tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl">
              {t.studio.headline}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)] lg:col-span-5">
            {t.studio.intro}
          </p>
        </div>

        {/* Minimal Hairline Process Triad */}
        <div className="mb-16 grid grid-cols-1 gap-8 border-y border-[var(--line-on-dark)] py-8 md:grid-cols-3">
          {t.studio.process.map((phase) => (
            <div key={phase.step}>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-dark-faint)]">
                {phase.step}
              </span>
              <h3 className="mt-2 text-lg font-light text-[var(--ink-on-dark)]">
                {phase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                {phase.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Borderless 2-Column Case Studies */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-2">
          {projects.map((project) => {
            const excerptId = `studio-${project.id}`;
            const active = currentTrack?.id === excerptId && isPlaying;
            const esCopy = locale === "es" ? ES_STUDIO_COPY[project.id] : undefined;
            const title =
              locale === "es"
                ? project.titleEs || esCopy?.title || project.title
                : project.title;
            const discipline =
              locale === "es"
                ? project.disciplineEs || esCopy?.discipline || project.discipline
                : project.discipline;
            const summary =
              locale === "es"
                ? project.summaryEs || esCopy?.summary || project.summary
                : project.summary;
            const deliverables =
              locale === "es"
                ? (project.deliverablesEs && project.deliverablesEs.length > 0
                    ? project.deliverablesEs
                    : esCopy?.deliverables) || project.deliverables
                : project.deliverables;

            return (
              <article key={project.id} className="group flex flex-col">
                <div className="overflow-hidden bg-[#121212]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.imageUrl}
                    alt={`${project.code} ${title}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="mt-5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                  <span className="flex items-center gap-2">
                    <span className={`status-dot ${ACCENT_DOT_CLASS[project.accentColor]}`} />
                    <span>{project.code}</span>
                    <span className="text-[var(--ink-on-dark-faint)]">·</span>
                    <span>{discipline}</span>
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-2 text-2xl font-light tracking-tight text-[var(--ink-on-dark)]">
                  {title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-on-dark)] pt-4">
                  <p className="font-mono text-xs text-[var(--ink-on-dark-faint)]">
                    {deliverables.join(" · ")}
                  </p>

                  {project.audioExcerpt && (
                    <button
                      type="button"
                      onClick={() => handlePlayExcerpt(project)}
                      className="inline-flex shrink-0 items-center gap-2 border-b border-[var(--accent-cobalt)] pb-0.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:opacity-75"
                    >
                      {active ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{active ? t.studio.pauseStudy : t.studio.listenStudy}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
