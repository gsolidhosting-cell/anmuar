"use client";

import React, { useState } from "react";
import type { SpaceProject } from "@/types/anmuar";
import { ACCENT_DOT_CLASS, ACCENT_HOVER_BORDER_CLASS } from "@/lib/accents";

interface SpacesSectionProps {
  spaces: SpaceProject[];
}

export function SpacesSection({ spaces }: SpacesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(spaces[0]?.id ?? "");
  const activeSpace = spaces.find((s) => s.id === selectedId) ?? spaces[0];

  return (
    <section
      id="spaces"
      className="surface-dark border-t border-[var(--line-on-dark)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
              <span className="status-dot bg-[var(--accent-magenta)]" />
              <span>02 / #SPACES — SPATIAL CURATION &amp; ACOUSTIC ARCHITECTURE</span>
            </p>
            <h2 className="mt-3 text-4xl font-light tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl lg:text-[54px]">
              Sound as architecture, never background noise.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)] lg:col-span-5">
            Tailored musical curation, listening rooms, and multi-channel sound installations for cultural houses, galleries, and architectural hospitality venues.
          </p>
        </div>

        {/* Active Technical Dossier + Minimalist Visual Plate */}
        {activeSpace && (
          <div className="mb-10 grid gap-8 border border-[var(--line-on-dark)] bg-[#0E0E0E] p-5 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[var(--line-on-dark)] bg-[#0A0A0A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSpace.imageUrl}
                  alt={`${activeSpace.code} — ${activeSpace.title}`}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--line-on-dark)] pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]">
                  <span className="flex items-center gap-2">
                    <span className={`status-dot ${ACCENT_DOT_CLASS[activeSpace.accentColor]}`} />
                    <span>{activeSpace.code}</span>
                  </span>
                  <span>
                    {activeSpace.location} · {activeSpace.year}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-light tracking-tight text-[var(--ink-on-dark)] sm:text-3xl">
                  {activeSpace.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)]">
                  {activeSpace.venue} — {activeSpace.typology}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-on-dark)]">
                  {activeSpace.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {activeSpace.curatorialNotes}
                </p>
              </div>

              {/* Technical Sheet Grid */}
              <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--line-on-dark)] pt-5 font-mono text-xs">
                <div className="border border-[var(--line-on-dark)] p-3.5">
                  <dt className="text-[11px] uppercase tracking-[0.15em] text-[var(--ink-on-dark-faint)]">
                    Acoustic System
                  </dt>
                  <dd className="mt-1.5 text-xs text-[var(--ink-on-dark)]">
                    {activeSpace.specs.acousticSystem}
                  </dd>
                </div>
                <div className="border border-[var(--line-on-dark)] p-3.5">
                  <dt className="text-[11px] uppercase tracking-[0.15em] text-[var(--ink-on-dark-faint)]">
                    Channel Array
                  </dt>
                  <dd className="mt-1.5 text-xs text-[var(--ink-on-dark)]">
                    {activeSpace.specs.channels}
                  </dd>
                </div>
                <div className="border border-[var(--line-on-dark)] p-3.5">
                  <dt className="text-[11px] uppercase tracking-[0.15em] text-[var(--ink-on-dark-faint)]">
                    Program Cycle
                  </dt>
                  <dd className="mt-1.5 text-xs text-[var(--ink-on-dark)]">
                    {activeSpace.specs.programCycle}
                  </dd>
                </div>
                <div className="border border-[var(--line-on-dark)] p-3.5">
                  <dt className="text-[11px] uppercase tracking-[0.15em] text-[var(--ink-on-dark-faint)]">
                    Envelope
                  </dt>
                  <dd className="mt-1.5 text-xs text-[var(--ink-on-dark)]">
                    {activeSpace.specs.surfaceArea}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* Minimalist Selector Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {spaces.map((space) => {
            const active = space.id === activeSpace?.id;
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => setSelectedId(space.id)}
                className={`group flex flex-col justify-between border p-4 text-left transition ${
                  active
                    ? "border-[var(--accent-cobalt)] bg-[#141414]"
                    : `border-[var(--line-on-dark)] bg-[#0C0C0C] ${ACCENT_HOVER_BORDER_CLASS[space.accentColor]}`
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                  <span className="flex items-center gap-2">
                    <span className={`status-dot ${ACCENT_DOT_CLASS[space.accentColor]}`} />
                    <span>{space.code}</span>
                  </span>
                  <span>{space.year}</span>
                </div>

                <div className="mt-4">
                  <h4 className="text-base font-medium text-[var(--ink-on-dark)]">
                    {space.title}
                  </h4>
                  <p className="mt-1.5 font-mono text-xs text-[var(--ink-on-dark-muted)]">
                    {space.location} · {space.specs.channels}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
