import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getStripeClient } from "@/lib/stripe";
import { formatPrice } from "@/lib/format";
import { ClearCartOnSuccess } from "@/components/ClearCartOnSuccess";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false, follow: false },
};

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function CheckoutSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { session_id } = await searchParams;
  const stripe = getStripeClient();

  let customerEmail: string | null = null;
  let amountTotal: number | null = null;
  let currency = "EUR";
  let paymentStatus: string | null = null;

  if (stripe && session_id) {
    try {
      const session = await stripe.checkout.sessions.retrieve(session_id);
      customerEmail = session.customer_details?.email ?? session.customer_email ?? null;
      amountTotal = session.amount_total ?? null;
      currency = (session.currency || "eur").toUpperCase();
      paymentStatus = session.payment_status;
    } catch {
      // Keep graceful confirmation view
    }
  }

  return (
    <main className="surface-dark flex min-h-[calc(100svh-var(--player-height))] items-center justify-center px-4 pt-[var(--nav-height)]">
      <ClearCartOnSuccess />
      <div className="w-full max-w-lg border border-[var(--line-on-dark)] bg-[#0D0D0D] p-8">
        <div className="flex items-center justify-between border-b border-[var(--line-on-dark)] pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
          <span className="flex items-center gap-2">
            <span className="status-dot bg-[var(--accent-emerald)]" />
            <span>Order Confirmed</span>
          </span>
          <span>ANMUAR MAILORDER</span>
        </div>

        <h1 className="mt-6 text-3xl font-light tracking-tight text-[var(--ink-on-dark)]">
          Thank you for supporting independent physical media.
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
          Your order has been registered and inventory reserved atomically. Vinyl editions are packed outside their outer sleeve inside reinforced corner-protected mailers.
        </p>

        <dl className="mt-6 divide-y divide-[var(--line-on-dark)] border-y border-[var(--line-on-dark)] font-mono text-xs">
          {session_id && (
            <div className="flex items-center justify-between py-3">
              <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                Reference
              </dt>
              <dd className="max-w-[240px] truncate text-[var(--ink-on-dark)]">
                {session_id}
              </dd>
            </div>
          )}
          {customerEmail && (
            <div className="flex items-center justify-between py-3">
              <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                Receipt Email
              </dt>
              <dd className="text-[var(--ink-on-dark)]">{customerEmail}</dd>
            </div>
          )}
          {amountTotal !== null && (
            <div className="flex items-center justify-between py-3">
              <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                Total Paid
              </dt>
              <dd className="tabular-nums text-[var(--ink-on-dark)]">
                {formatPrice(amountTotal, currency)}
              </dd>
            </div>
          )}
          {paymentStatus && (
            <div className="flex items-center justify-between py-3">
              <dt className="uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                Status
              </dt>
              <dd className="uppercase text-[var(--ink-on-dark)]">{paymentStatus}</dd>
            </div>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#records"
            className="border border-[var(--line-on-dark-strong)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]"
          >
            Return to Catalogue
          </Link>
          <Link
            href="/#care"
            className="border border-[var(--line-on-dark)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--accent-emerald)] hover:text-[var(--ink-on-dark)]"
          >
            Vinyl Care Guide
          </Link>
        </div>
      </div>
    </main>
  );
}
