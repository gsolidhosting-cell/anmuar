"use client";

import React from "react";
import type { CareGuide, SiteSettings } from "@/types/anmuar";
import { useLocale } from "@/context/LocaleContext";

interface CareSectionProps {
  settings: SiteSettings;
  guides: CareGuide[];
}

/**
 * Quiet Minimalist Editorial Care Section:
 * Dedicated exclusively to ANMUAR's commitment to animals & animal welfare.
 * Matches Studio's calm editorial rhythm; future solidarity initiatives remain hidden
 * until settings.showCareGuides is enabled in /cms.
 */
export function CareSection({ settings, guides }: CareSectionProps) {
  const { locale, t } = useLocale();

  const bodyText =
    locale === "es"
      ? settings.careBodyEs || settings.careBodyEn
      : settings.careBodyEn || settings.careBodyEs;

  return (
    <section
      id="care"
      className="surface-dark border-t border-[var(--line-on-dark)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-normal tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-4xl">
              {t.care.headline}
            </h2>
          </div>

          <div className="lg:col-span-7">
            {bodyText && (
              <p className="max-w-2xl text-justify text-base leading-[1.75] text-[var(--ink-on-dark-muted)] sm:text-lg">
                {bodyText}
              </p>
            )}
          </div>
        </div>

        {/* Future real care initiatives (hidden by default) */}
        {settings.showCareGuides && guides.length > 0 && (
          <div className="mt-16 divide-y divide-[var(--line-on-dark)] border-t border-[var(--line-on-dark)] pt-8">
            {guides.map((guide) => (
              <article key={guide.id} className="py-6">
                <h3 className="text-lg font-medium text-[var(--ink-on-dark)]">
                  {locale === "es" ? guide.titleEs || guide.title : guide.title}
                </h3>
                <p className="mt-2 max-w-2xl text-justify text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {locale === "es"
                    ? guide.summaryEs || guide.summary
                    : guide.summary}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
