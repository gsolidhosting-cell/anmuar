import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout Cancelled",
  robots: { index: false, follow: false },
};

export default function CheckoutCancelPage() {
  return (
    <main className="surface-dark flex min-h-[calc(100svh-var(--player-height))] items-center justify-center px-4 pt-[var(--nav-height)]">
      <div className="w-full max-w-lg border border-[var(--line-on-dark)] bg-[#0D0D0D] p-8">
        <div className="flex items-center justify-between border-b border-[var(--line-on-dark)] pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
          <span className="flex items-center gap-2">
            <span className="status-dot bg-[var(--accent-ochre)]" />
            <span>Checkout Cancelled</span>
          </span>
          <span>NO CHARGE MADE</span>
        </div>

        <h1 className="mt-6 text-3xl font-light tracking-tight text-[var(--ink-on-dark)]">
          Your vinyl bag is still waiting.
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
          No payment was processed and your selected editions remain in your bag. You can return to the catalogue at any time or contact our desk if you need assistance with combined shipping.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#records"
            className="border border-[var(--line-on-dark-strong)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]"
          >
            Back to #records
          </Link>
          <Link
            href="/#contact"
            className="border border-[var(--line-on-dark)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--line-on-dark-strong)] hover:text-[var(--ink-on-dark)]"
          >
            Contact Desk
          </Link>
        </div>
      </div>
    </main>
  );
}
