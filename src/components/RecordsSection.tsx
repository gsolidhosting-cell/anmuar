"use client";

import React, { useEffect, useState } from "react";
import type { SoundCloudFeedItem, VinylRecord } from "@/types/anmuar";
import { RecordGrid } from "@/components/RecordGrid";
import { SoundCloudArchive } from "@/components/SoundCloudArchive";
import { useLocale } from "@/context/LocaleContext";

interface RecordsSectionProps {
  records: VinylRecord[];
  initialSoundCloudItems: SoundCloudFeedItem[];
  soundcloudProfileUrl: string;
}

export function RecordsSection({
  records,
  initialSoundCloudItems,
  soundcloudProfileUrl,
}: RecordsSectionProps) {
  const { t } = useLocale();
  const [activeTab, setActiveTab] = useState<"catalogue" | "soundcloud">("catalogue");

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
              {activeTab === "catalogue" ? t.records.catalogueTitle : t.records.soundcloudTitle}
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
              {t.records.tabCatalogue} ({records.length})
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
          <RecordGrid records={records} />
        ) : (
          <SoundCloudArchive
            initialItems={initialSoundCloudItems}
            profileUrl={soundcloudProfileUrl}
          />
        )}
      </div>
    </section>
  );
}
