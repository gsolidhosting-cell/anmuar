"use client";

import React, { useEffect, useState } from "react";
import type { SoundCloudFeedItem, VinylRecord } from "@/types/anmuar";
import { RecordGrid } from "@/components/RecordGrid";
import { SoundCloudArchive } from "@/components/SoundCloudArchive";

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
  const [activeTab, setActiveTab] = useState<"catalogue" | "soundcloud">("catalogue");

  // Support deep linking directly to #records-soundcloud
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

  const inStockCount = records.filter((r) => r.inventory.status === "in_stock").length;

  return (
    <section
      id="records"
      className="surface-light border-t border-[var(--line-on-light)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Section Editorial Header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--ink-on-light-muted)]">
              <span className="status-dot bg-[var(--accent-cobalt)]" />
              <span>01 / #RECORDS — PHYSICAL ARCHIVE &amp; SOUND STREAM</span>
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.025em] text-[var(--ink-on-light)] sm:text-5xl">
              Records &amp; Sonic Archive
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-light-muted)]">
            <span>{records.length} Indexed Editions</span>
            <span className="flex items-center gap-1.5">
              <span className="status-dot bg-[var(--accent-emerald)]" />
              <span>{inStockCount} Available Now</span>
            </span>
          </div>
        </div>

        {/* Tab Switcher: VINYL CATALOGUE vs SOUNDCLOUD ARCHIVE */}
        <div
          role="tablist"
          aria-label="Records views"
          className="mb-8 flex flex-wrap gap-3 border-b border-[var(--line-on-light)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "catalogue"}
            onClick={() => setActiveTab("catalogue")}
            className={`relative -mb-px flex items-center gap-2.5 border-b pb-3.5 pr-4 font-mono text-xs uppercase tracking-[0.2em] transition ${
              activeTab === "catalogue"
                ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                : "border-transparent text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
            }`}
          >
            <span
              className={`status-dot ${
                activeTab === "catalogue"
                  ? "bg-[var(--accent-cobalt)]"
                  : "bg-[var(--ink-on-light-faint)]/40"
              }`}
            />
            <span>Vinyl Catalogue</span>
            <span className="text-[10px] text-[var(--ink-on-light-faint)]">
              ({records.length})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "soundcloud"}
            onClick={() => setActiveTab("soundcloud")}
            className={`relative -mb-px flex items-center gap-2.5 border-b pb-3.5 px-2 font-mono text-xs uppercase tracking-[0.2em] transition ${
              activeTab === "soundcloud"
                ? "border-[var(--accent-cobalt)] text-[var(--ink-on-light)]"
                : "border-transparent text-[var(--ink-on-light-muted)] hover:text-[var(--ink-on-light)]"
            }`}
          >
            <span
              className={`status-dot ${
                activeTab === "soundcloud"
                  ? "bg-[var(--accent-emerald)]"
                  : "bg-[var(--ink-on-light-faint)]/40"
              }`}
            />
            <span>SoundCloud Archive — Mixes, Live Sets &amp; Podcasts</span>
            <span className="text-[10px] text-[var(--ink-on-light-faint)]">
              ({initialSoundCloudItems.length})
            </span>
          </button>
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

        {/* Secondary Archival Cross-Link so both are discoverable without clutter */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--line-on-light)] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-[var(--ink-on-light-muted)]">
            Audio playback remains uninterrupted while navigating across #records, #spaces, #studio, #care, and #contact.
          </p>
          <button
            type="button"
            onClick={() =>
              setActiveTab((t) => (t === "catalogue" ? "soundcloud" : "catalogue"))
            }
            className="border border-[var(--line-on-light-strong)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-on-light)] transition hover:border-[var(--accent-cobalt)]"
          >
            {activeTab === "catalogue"
              ? "Switch to SoundCloud Archive →"
              : "← Back to Vinyl Catalogue"}
          </button>
        </div>
      </div>
    </section>
  );
}
