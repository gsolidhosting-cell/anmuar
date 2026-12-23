"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { CareGuide } from "@/types/anmuar";
import { ACCENT_DOT_CLASS, ACCENT_HOVER_BORDER_CLASS } from "@/lib/accents";

interface CareSectionProps {
  guides: CareGuide[];
}

export function CareSection({ guides }: CareSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(guides[0]?.id ?? "");

  return (
    <section
      id="care"
      className="surface-dark border-t border-[var(--line-on-dark)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
              <span className="status-dot bg-[var(--accent-emerald)]" />
              <span>04 / #CARE — VINYL CONSERVATION, LISTENING &amp; STEWARDSHIP</span>
            </p>
            <h2 className="mt-3 text-4xl font-light tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl lg:text-[54px]">
              Preserving matter, sound, and living ecosystems.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)] lg:col-span-5">
            Practical archival manuals for caring for heavyweight vinyl and calibrating conscious listening spaces—alongside ANMUAR’s founding commitment to animal welfare sanctuaries.
          </p>
        </div>

        {/* Guide Cards Accordion Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {guides.map((guide) => {
            const isExpanded = expandedId === guide.id;
            return (
              <article
                key={guide.id}
                className={`border bg-[#0D0D0D] transition ${
                  isExpanded
                    ? "border-[var(--line-on-dark-strong)]"
                    : `border-[var(--line-on-dark)] ${ACCENT_HOVER_BORDER_CLASS[guide.accentColor]}`
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? "" : guide.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-4 p-6 text-left"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
                      <span className={`status-dot ${ACCENT_DOT_CLASS[guide.accentColor]}`} />
                      <span>{guide.code}</span>
                      <span className="text-[var(--ink-on-dark-faint)]">/</span>
                      <span>{guide.categoryLabel}</span>
                      <span className="text-[var(--ink-on-dark-faint)]">·</span>
                      <span>{guide.readingTime}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-light tracking-tight text-[var(--ink-on-dark)]">
                      {guide.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-on-dark-muted)]">
                      {guide.summary}
                    </p>
                  </div>

                  <span className="mt-1 shrink-0 border border-[var(--line-on-dark)] p-1.5 text-[var(--ink-on-dark-muted)]">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div className="border-t border-[var(--line-on-dark)] px-6 pb-6 pt-5">
                    {/* Principles */}
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-faint)]">
                      Core Principles
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {guide.principles.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-on-dark)]"
                        >
                          <span
                            className={`mt-2 status-dot ${ACCENT_DOT_CLASS[guide.accentColor]}`}
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Practical Protocol */}
                    <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-faint)]">
                      Practical Protocol
                    </p>
                    <div className="mt-3 divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)]">
                      {guide.protocol.map((item) => (
                        <div key={item.step} className="p-4">
                          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark)]">
                            {item.step}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {guide.footnote && (
                      <p className="mt-4 font-mono text-xs text-[var(--ink-on-dark-faint)]">
                        Note: {guide.footnote}
                      </p>
                    )}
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
