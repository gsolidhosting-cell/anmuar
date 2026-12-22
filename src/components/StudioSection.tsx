"use client";

import React from "react";
import { Pause, Play } from "lucide-react";
import type { StudioProject } from "@/types/anmuar";
import { useAudio } from "@/context/AudioContext";
import { ACCENT_DOT_CLASS, ACCENT_HOVER_BORDER_CLASS } from "@/lib/accents";

interface StudioSectionProps {
  projects: StudioProject[];
}

const STUDIO_PROCESS = [
  {
    step: "01",
    title: "Acoustic & Cultural Audit",
    detail:
      "Mapping architectural reverb profiles, brand cadence, and listening context before a single frequency is sculpted.",
  },
  {
    step: "02",
    title: "Sonic Grammar & Recording",
    detail:
      "Hardware synthesis, field-recorded room impulses, and bespoke compositions tuned for spatial warmth and clarity.",
  },
  {
    step: "03",
    title: "Mastering & Spatial Integration",
    detail:
      "Delivery across vinyl lacquer, multi-channel installations, film theatrical mixes, and adaptive hospitality systems.",
  },
];

export function StudioSection({ projects }: StudioSectionProps) {
  const { currentTrack, isPlaying, playTrack } = useAudio();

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
      className="surface-dark border-t border-[var(--line-on-dark)] bg-[#0C0C0C] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Header */}
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--ink-on-dark-muted)]">
              <span className="status-dot bg-[var(--accent-ochre)]" />
              <span>03 / #STUDIO — SONIC DIRECTION &amp; AUDITORY IDENTITY</span>
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl">
              Coherence over noise.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-on-dark-muted)] lg:col-span-5">
            A dedicated creative studio where sound, visual minimalism, and context converge—developing auditory identities, original scores, and spatial sound design for cultural institutions and visionary studios.
          </p>
        </div>

        {/* Process Triad */}
        <div className="mb-14 grid grid-cols-1 divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STUDIO_PROCESS.map((phase) => (
            <div key={phase.step} className="p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-on-dark-faint)]">
                PHASE {phase.step}
              </span>
              <h3 className="mt-2 text-base font-medium text-[var(--ink-on-dark)]">
                {phase.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
                {phase.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Selected Works / Case Studies */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => {
            const excerptId = `studio-${project.id}`;
            const active = currentTrack?.id === excerptId && isPlaying;

            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between border border-[var(--line-on-dark)] bg-[#0A0A0A] transition ${ACCENT_HOVER_BORDER_CLASS[project.accentColor]}`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-[var(--line-on-dark)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)]">
                    <span className="flex items-center gap-2">
                      <span className={`status-dot ${ACCENT_DOT_CLASS[project.accentColor]}`} />
                      <span>{project.code}</span>
                      <span className="text-[var(--ink-on-dark-faint)]">/</span>
                      <span>{project.discipline}</span>
                    </span>
                    <span>{project.year}</span>
                  </div>

                  {/* Visual Study Plate */}
                  <div className="border-b border-[var(--line-on-dark)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageUrl}
                      alt={`${project.code} ${project.title}`}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>

                  {/* Narrative */}
                  <div className="p-5 sm:p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]">
                      Partner: {project.client}
                    </p>
                    <h3 className="mt-1.5 text-xl font-light tracking-tight text-[var(--ink-on-dark)]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                      {project.summary}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--ink-on-dark-faint)]">
                      {project.processNotes}
                    </p>

                    {/* Deliverables Tags */}
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.deliverables.map((del) => (
                        <li
                          key={del}
                          className="border border-[var(--line-on-dark)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)]"
                        >
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Audio Study Footer */}
                {project.audioExcerpt && (
                  <div className="flex items-center justify-between gap-3 border-t border-[var(--line-on-dark)] px-5 py-3.5 sm:px-6">
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-faint)]">
                        Audio Study
                      </p>
                      <p className="truncate font-mono text-xs text-[var(--ink-on-dark)]">
                        {project.audioExcerpt.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePlayExcerpt(project)}
                      className={`inline-flex shrink-0 items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
                        active
                          ? "border-[var(--accent-cobalt)] text-[var(--ink-on-dark)]"
                          : "border-[var(--line-on-dark-strong)] text-[var(--ink-on-dark-muted)] hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-on-dark)]"
                      }`}
                    >
                      {active ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      <span>{active ? "Pause" : "Listen"}</span>
                      <span className="text-[var(--ink-on-dark-faint)]">
                        {project.audioExcerpt.duration}
                      </span>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
