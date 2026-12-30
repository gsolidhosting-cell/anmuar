"use client";

import React, { useState } from "react";
import type { SiteSettings, VinylRecord } from "@/types/anmuar";
import { RecordGrid } from "@/components/RecordGrid";
import { useLocale } from "@/context/LocaleContext";
import { trackReleaseListSignup } from "@/lib/analytics";

interface RecordsSectionProps {
  records: VinylRecord[];
  settings: SiteSettings;
}

export function PlatformIcons({
  settings,
  tone = "light",
}: {
  settings: SiteSettings;
  tone?: "light" | "dark";
}) {
  const iconClass =
    tone === "light"
      ? "text-[var(--ink-on-light-muted)] transition duration-200 hover:text-[var(--ink-on-light)]"
      : "text-[var(--ink-on-dark-muted)] transition duration-200 hover:text-[var(--ink-on-dark)]";

  return (
    <div className="flex items-center gap-5" aria-label="Official platforms">
      {settings.instagramUrl && (
        <a
          href={settings.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className={iconClass}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-[17px] w-[17px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        </a>
      )}

      {settings.soundcloudProfileUrl && (
        <a
          href={settings.soundcloudProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="SoundCloud"
          title="SoundCloud"
          className={iconClass}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-[18px] w-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 15v-2" />
            <path d="M6 16v-5" />
            <path d="M9 16V9" />
            <path d="M12 16V8.5a4.5 4.5 0 0 1 7.6 2.1A3.2 3.2 0 0 1 18.8 16H12Z" />
          </svg>
        </a>
      )}

      {settings.bandcampUrl && (
        <a
          href={settings.bandcampUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bandcamp"
          title="Bandcamp"
          className={iconClass}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-[17px] w-[17px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="3,17 9.5,7 21,7 14.5,17" />
          </svg>
        </a>
      )}

      {settings.beatportUrl && (
        <a
          href={settings.beatportUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Beatport"
          title="Beatport"
          className={iconClass}
        >
          {/* Minimalist monochrome Beatport headphones/mark */}
          <svg
            viewBox="0 0 24 24"
            className="h-[17px] w-[17px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 4v9.5" />
            <circle cx="12.5" cy="14.5" r="4.5" />
            <path d="M9 7.5 13 4" />
          </svg>
        </a>
      )}
    </div>
  );
}

export function RecordsSection({ records, settings }: RecordsSectionProps) {
  const { locale, t } = useLocale();
  const [listEmail, setListEmail] = useState("");
  const [listState, setListState] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listEmail.trim() || listState === "sending") return;
    setListState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: listEmail,
          interest: "news_releases",
          locale,
        }),
      });
      if (!res.ok) {
        setListState("error");
        return;
      }
      trackReleaseListSignup("news_releases");
      setListState("done");
      setListEmail("");
    } catch {
      setListState("error");
    }
  };

  return (
    <section
      id="records"
      className="surface-light border-t border-[var(--line-on-light)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Minimal Archival Header */}
        <div className="mb-14 flex flex-col gap-6 border-b border-[var(--line-on-light)] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-on-light-muted)]">
              {t.records.eyebrow}
            </p>
            <div className="mt-2.5 flex items-baseline gap-3">
              <h2 className="text-3xl font-medium tracking-[-0.025em] text-[var(--ink-on-light)] sm:text-4xl">
                {t.records.catalogueTitle}
              </h2>
              <span className="font-mono text-xs tabular-nums text-[var(--ink-on-light-faint)]">
                ({records.length})
              </span>
            </div>
          </div>

          <PlatformIcons settings={settings} tone="light" />
        </div>

        {/* Clean Release Catalogue Grid */}
        <RecordGrid
          records={records}
          enableDirectStore={Boolean(settings.enableDirectStore)}
          showFilters={Boolean(settings.showRecordFilters || settings.enableDirectStore)}
        />

        {/* Ultra-Discreet Newsletter: News & Releases */}
        <div className="mt-24 flex flex-col gap-5 border-t border-[var(--line-on-light)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium tracking-[-0.01em] text-[var(--ink-on-light)]">
            {t.records.newsTitle}
          </p>

          {listState === "done" ? (
            <p className="text-xs text-[var(--ink-on-light-muted)]">
              {t.records.newsDone}
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-sm items-center gap-4 border-b border-[var(--line-on-light-strong)] pb-2 focus-within:border-[var(--ink-on-light)]"
            >
              <input
                type="email"
                required
                value={listEmail}
                onChange={(e) => setListEmail(e.target.value)}
                placeholder={t.records.newsPlaceholder}
                aria-label={t.records.newsTitle}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ink-on-light)] placeholder:text-[var(--ink-on-light-faint)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={listState === "sending"}
                className="shrink-0 text-xs font-medium text-[var(--ink-on-light)] transition hover:opacity-65 disabled:opacity-40"
              >
                {t.records.newsCta}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
