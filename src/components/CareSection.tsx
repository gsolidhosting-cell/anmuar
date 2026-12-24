"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { CareGuide } from "@/types/anmuar";
import { ACCENT_DOT_CLASS } from "@/lib/accents";
import { useLocale } from "@/context/LocaleContext";
import { ES_CARE_COPY } from "@/lib/i18n";

interface CareSectionProps {
  guides: CareGuide[];
}

export function CareSection({ guides }: CareSectionProps) {
  const { locale, t } = useLocale();
  const [expandedId, setExpandedId] = useState<string>(guides[0]?.id ?? "");

  return (
    <section
      id="care"
      className="surface-dark border-t border-[var(--line-on-dark)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Header */}
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
              <span className="status-dot bg-[var(--accent-emerald)]" />
              <span>{t.care.eyebrow}</span>
            </p>
            <h2 className="mt-3 text-4xl font-light tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl">
              {t.care.headline}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)] lg:col-span-5">
            {t.care.intro}
          </p>
        </div>

        {/* Pure 1px-Hairline Editorial Accordion List (Zero nested boxes) */}
        <div className="divide-y divide-[var(--line-on-dark)] border-y border-[var(--line-on-dark)]">
          {guides.map((guide) => {
            const isExpanded = expandedId === guide.id;
            const esCopy = locale === "es" ? ES_CARE_COPY[guide.id] : undefined;
            const categoryLabel =
              locale === "es"
                ? guide.categoryLabelEs || esCopy?.categoryLabel || guide.categoryLabel
                : guide.categoryLabel;
            const title =
              locale === "es"
                ? guide.titleEs || esCopy?.title || guide.title
                : guide.title;
            const summary =
              locale === "es"
                ? guide.summaryEs || esCopy?.summary || guide.summary
                : guide.summary;
            const principles =
              locale === "es"
                ? (guide.principlesEs && guide.principlesEs.length > 0
                    ? guide.principlesEs
                    : esCopy?.principles) || guide.principles
                : guide.principles;
            const protocol =
              locale === "es"
                ? (guide.protocolEs && guide.protocolEs.length > 0
                    ? guide.protocolEs
                    : esCopy?.protocol) || guide.protocol
                : guide.protocol;
            const footnote =
              locale === "es"
                ? guide.footnoteEs || esCopy?.footnote || guide.footnote
                : guide.footnote;

            return (
              <article key={guide.id}>
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? "" : guide.id)}
                  aria-expanded={isExpanded}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <div className="grid flex-1 gap-2 sm:grid-cols-12 sm:items-baseline">
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)] sm:col-span-4">
                      <span className={`status-dot ${ACCENT_DOT_CLASS[guide.accentColor]}`} />
                      <span>{guide.code}</span>
                      <span className="text-[var(--ink-on-dark-faint)]">/</span>
                      <span>{categoryLabel}</span>
                    </div>
                    <h3 className="text-xl font-light tracking-tight text-[var(--ink-on-dark)] transition group-hover:opacity-80 sm:col-span-7 sm:text-2xl">
                      {title}
                    </h3>
                    <span className="hidden text-right font-mono text-xs text-[var(--ink-on-dark-faint)] sm:col-span-1 sm:block">
                      {guide.readingTime}
                    </span>
                  </div>

                  <span className="shrink-0 text-[var(--ink-on-dark-muted)]">
                    {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isExpanded && (
                  <div className="grid gap-10 pb-10 pt-2 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-5 lg:col-start-1">
                      <p className="text-[15px] leading-relaxed text-[var(--ink-on-dark)]">
                        {summary}
                      </p>
                      <ul className="space-y-2.5">
                        {principles.map((p) => (
                          <li
                            key={p}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]"
                          >
                            <span
                              className={`mt-2 status-dot ${ACCENT_DOT_CLASS[guide.accentColor]}`}
                            />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-5 lg:col-span-6 lg:col-start-7">
                      {protocol.map((item) => (
                        <div
                          key={item.step}
                          className="border-t border-[var(--line-on-dark)] pt-4 first:border-t-0 first:pt-0"
                        >
                          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark)]">
                            {item.step}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                            {item.detail}
                          </p>
                        </div>
                      ))}

                      {footnote && (
                        <p className="pt-2 font-mono text-xs text-[var(--ink-on-dark-faint)]">
                          {footnote}
                        </p>
                      )}
                    </div>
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
