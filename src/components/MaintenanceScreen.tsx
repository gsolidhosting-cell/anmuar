"use client";

import React from "react";
import { useLocale } from "@/context/LocaleContext";
import type { SiteSettings } from "@/types/anmuar";

export function MaintenanceScreen({ settings }: { settings: SiteSettings }) {
  const { locale, setLocale, t } = useLocale();
  const contactEmail = settings.contactEmail || "info@anmuar.com";

  return (
    <main className="surface-dark flex min-h-[100svh] flex-col items-center justify-between px-6 py-10 text-center">
      {/* Subtle top language toggle */}
      <div className="flex w-full max-w-[1280px] justify-end">
        <div
          role="group"
          aria-label="Language"
          className="flex items-center gap-2 text-xs tracking-[0.06em] text-[var(--ink-on-dark-muted)]"
        >
          <button
            type="button"
            onClick={() => setLocale("en")}
            className={`transition ${
              locale === "en"
                ? "text-[var(--ink-on-dark)]"
                : "text-[var(--ink-on-dark-faint)] hover:text-[var(--ink-on-dark)]"
            }`}
          >
            English
          </button>
          <span className="text-[var(--ink-on-dark-faint)]">/</span>
          <button
            type="button"
            onClick={() => setLocale("es")}
            className={`transition ${
              locale === "es"
                ? "text-[var(--ink-on-dark)]"
                : "text-[var(--ink-on-dark-faint)] hover:text-[var(--ink-on-dark)]"
            }`}
          >
            Spanish
          </button>
        </div>
      </div>

      {/* Centered Emblem + Quiet Editorial Message */}
      <div className="my-auto flex max-w-md flex-col items-center py-12">
        <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[var(--line-on-dark)] bg-white sm:h-40 sm:w-40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/artworks/logo-dark.png"
            alt="ANMUAR"
            className="w-24 object-contain sm:w-28"
          />
        </div>

        <p className="mt-10 text-[11px] uppercase tracking-[0.22em] text-[var(--ink-on-dark-faint)]">
          {t.maintenance.eyebrow}
        </p>

        <h1 className="mt-4 text-2xl font-normal tracking-[-0.02em] text-[var(--ink-on-dark)] sm:text-3xl">
          {t.maintenance.headline}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
          {t.maintenance.body}
        </p>

        <div className="mt-10 border-t border-[var(--line-on-dark)] pt-6">
          <p className="text-xs text-[var(--ink-on-dark-faint)]">
            {t.maintenance.contactLabel}
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-1 inline-block text-sm text-[var(--ink-on-dark)] transition hover:opacity-70"
          >
            {contactEmail}
          </a>
        </div>
      </div>

      {/* Discreet footer */}
      <p className="text-xs text-[var(--ink-on-dark-faint)]">
        © {new Date().getFullYear()} ANMUAR · Diseñado por: MDev - Marco Daza
      </p>
    </main>
  );
}
