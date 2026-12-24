"use client";

import React from "react";
import Link from "next/link";
import { NextStudio } from "next-sanity/studio";
import sanityConfig from "@/sanity/sanity.config";

export default function StudioCmsPage() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const configured =
    Boolean(projectId) &&
    projectId !== "your_sanity_project_id" &&
    projectId !== "demo-anmuar-id";

  if (!configured) {
    return (
      <main className="surface-dark flex min-h-screen items-center justify-center p-6">
        <div className="max-w-lg border border-[var(--line-on-dark)] bg-[#0E0E0E] p-8">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
            <span className="status-dot bg-[var(--accent-ochre)]" />
            <span>ANMUAR Sanity v3 Studio</span>
          </div>
          <h1 className="mt-4 text-2xl font-light text-[var(--ink-on-dark)]">
            Connect your Sanity Project ID
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
            Set <code className="text-[var(--ink-on-dark)]">NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code className="text-[var(--ink-on-dark)]">NEXT_PUBLIC_SANITY_DATASET</code> in{" "}
            <code className="text-[var(--ink-on-dark)]">.env.local</code> (or Render Environment Variables) to mount the embedded ANMUAR Editorial CMS for{" "}
            <code>siteSettings</code>, <code>record</code>, <code>space</code>, <code>partnerLogo</code>,{" "}
            <code>eventDate</code>, <code>studioProject</code>, and <code>careGuide</code>.
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-block border border-[var(--line-on-dark-strong)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark)] hover:border-[var(--accent-cobalt)]"
            >
              ← Return to ANMUAR
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <NextStudio config={sanityConfig} />;
}
