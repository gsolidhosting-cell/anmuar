"use client";

import React, { useState } from "react";
import type { SpaceProject } from "@/types/anmuar";
import { ACCENT_DOT_CLASS } from "@/lib/accents";
import { useLocale } from "@/context/LocaleContext";
import { ES_SPACE_COPY } from "@/lib/i18n";

interface SpacesSectionProps {
  spaces: SpaceProject[];
}

export function SpacesSection({ spaces }: SpacesSectionProps) {
  const { locale, t } = useLocale();
  const [selectedId, setSelectedId] = useState<string>(spaces[0]?.id ?? "");
  const activeSpace = spaces.find((s) => s.id === selectedId) ?? spaces[0];
  const activeEs =
    locale === "es" && activeSpace ? ES_SPACE_COPY[activeSpace.id] : undefined;

  return (
    <section
      id="spaces"
      className="surface-dark border-t border-[var(--line-on-dark)] py-24 sm:py-32"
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

        {/* Pure Editorial Split: Index List (7 cols) + Quiet Active Plate (5 cols) */}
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
                        ? ES_SPACE_COPY[space.id]?.title || space.title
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

          {/* Right: Clean Single Active Dossier (Zero nested boxes) */}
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
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                  <span>{activeSpace.venue}</span>
                  <span>
                    {activeSpace.location} · {activeSpace.year}
                  </span>
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ink-on-dark)]">
                  {activeEs?.summary || activeSpace.summary}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {activeEs?.curatorialNotes || activeSpace.curatorialNotes}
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
      </div>
    </section>
  );
}
