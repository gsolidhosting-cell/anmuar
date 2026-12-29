"use client";

import React from "react";
import type { SiteSettings, StudioProject } from "@/types/anmuar";
import { useLocale } from "@/context/LocaleContext";

interface StudioSectionProps {
  settings: SiteSettings;
  projects: StudioProject[];
}

/**
 * Quiet Minimalist Editorial Studio Section:
 * Presents ANMUAR's creative space & relationship between music, production, and visual art.
 * Future real projects stay hidden until settings.showStudioProjects is enabled in /cms.
 */
export function StudioSection({ settings, projects }: StudioSectionProps) {
  const { locale, t } = useLocale();

  const bodyText =
    locale === "es"
      ? settings.studioBodyEs || settings.studioBodyEn
      : settings.studioBodyEn || settings.studioBodyEs;

  return (
    <section
      id="studio"
      className="surface-dark border-t border-[var(--line-on-dark)] bg-[#0C0C0C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-normal tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-4xl">
              {t.studio.headline}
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

        {/* Future real projects grid (hidden by default) */}
        {settings.showStudioProjects && projects.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[var(--line-on-dark)] pt-14 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.id} className="space-y-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <h3 className="text-lg font-medium text-[var(--ink-on-dark)]">
                  {locale === "es"
                    ? project.titleEs || project.title
                    : project.title}
                </h3>
                <p className="text-justify text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {locale === "es"
                    ? project.summaryEs || project.summary
                    : project.summary}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
