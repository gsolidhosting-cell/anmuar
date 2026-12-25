"use client";

import React, { useEffect, useState } from "react";
import type { SoundCloudFeedItem, VinylRecord } from "@/types/anmuar";
import { RecordGrid } from "@/components/RecordGrid";
import { SoundCloudArchive } from "@/components/SoundCloudArchive";
import { useLocale } from "@/context/LocaleContext";
import { trackReleaseListSignup } from "@/lib/analytics";

interface RecordsSectionProps {
  records: VinylRecord[];
  initialSoundCloudItems: SoundCloudFeedItem[];
  soundcloudProfileUrl: string;
  enableDirectStore?: boolean;
}

export function RecordsSection({
  records,
  initialSoundCloudItems,
  soundcloudProfileUrl,
  enableDirectStore = false,
}: RecordsSectionProps) {
  const { locale, t } = useLocale();
  const [activeTab, setActiveTab] = useState<"catalogue" | "soundcloud">("catalogue");
  const [listEmail, setListEmail] = useState("");
  const [listState, setListState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const hasDirectStore =
    enableDirectStore ||
    records.some(
      (r) => r.purchaseMode === "direct_vinyl" || r.purchaseMode === "both"
    );

  const handleVinylListSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listEmail.trim() || listState === "sending") return;
    setListState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: listEmail, interest: "vinyl_list", locale }),
      });
      if (!res.ok) {
        setListState("error");
        return;
      }
      trackReleaseListSignup("vinyl_list");
      setListState("done");
      setListEmail("");
    } catch {
      setListState("error");
    }
  };

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#records-soundcloud") {
        setActiveTab("soundcloud");
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <section
      id="records"
      className="surface-light py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Clean Archival Header + Tab Switch */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-light-muted)]">
              <span className="status-dot bg-[var(--accent-cobalt)]" />
              <span>{t.records.eyebrow}</span>
            </p>
            <h2 className="mt-3 text-4xl font-light tracking-[-0.025em] text-[var(--ink-on-light)] sm:text-5xl">
              {activeTab === "catalogue"
                ? hasDirectStore
                  ? t.records.catalogueTitle
                  : t.records.catalogueDigitalTitle
                : t.records.soundcloudTitle}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Records views"
            className="flex flex-wrap items-center gap-7 font-mono text-xs uppercase tracking-[0.18em]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "catalogue"}
              onClick={() => setActiveTab("catalogue")}
              className={`border-b pb-1.5 transition ${
                activeTab === "catalogue"
                  ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                  : "border-transparent text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
              }`}
            >
              {hasDirectStore ? t.records.tabCatalogue : t.records.tabCatalogueDigital} ({records.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "soundcloud"}
              onClick={() => setActiveTab("soundcloud")}
              className={`inline-flex items-center gap-2 border-b pb-1.5 transition ${
                activeTab === "soundcloud"
                  ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                  : "border-transparent text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
              }`}
            >
              <span className="status-dot bg-[var(--accent-emerald)]" />
              <span>{t.records.tabSoundcloud} ({initialSoundCloudItems.length})</span>
            </button>
          </div>
        </div>

        {/* Active Panel */}
        {activeTab === "catalogue" ? (
          <RecordGrid records={records} enableDirectStore={enableDirectStore} />
        ) : (
          <SoundCloudArchive
            initialItems={initialSoundCloudItems}
            profileUrl={soundcloudProfileUrl}
          />
        )}

        {/* Private Release / Vinyl List — 1-Line Alert Strip */}
        <div className="mt-20 flex flex-col gap-5 border-t border-[var(--line-on-light)] pt-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-light)]">
              <span className="status-dot bg-[var(--accent-ochre)]" />
              <span>
                {hasDirectStore
                  ? t.records.vinylListLabel
                  : t.records.vinylListDigitalLabel}
              </span>
            </p>
            <p className="mt-1.5 text-sm text-[var(--ink-on-light-muted)]">
              {hasDirectStore
                ? t.records.vinylListDesc
                : t.records.vinylListDigitalDesc}
            </p>
          </div>

          {listState === "done" ? (
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light)]">
              <span className="status-dot bg-[var(--accent-emerald)]" />
              <span>{t.records.vinylListDone}</span>
            </p>
          ) : (
            <form
              onSubmit={handleVinylListSubmit}
              className="flex w-full max-w-md items-center gap-4 border-b border-[var(--line-on-light-strong)] pb-2 focus-within:border-[var(--accent-cobalt)]"
            >
              <input
                type="email"
                required
                value={listEmail}
                onChange={(e) => setListEmail(e.target.value)}
                placeholder={t.records.repressPlaceholder}
                aria-label={t.records.vinylListLabel}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ink-on-light)] placeholder:text-[var(--ink-on-light-faint)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={listState === "sending"}
                className="shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-light)] transition hover:opacity-70 disabled:opacity-40"
              >
                {t.records.vinylListCta} →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
