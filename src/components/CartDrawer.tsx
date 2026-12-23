"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { ACCENT_DOT_CLASS } from "@/lib/accents";
import { formatPrice, SHIPPING_OPTIONS } from "@/lib/format";

export function CartDrawer() {
  const { t } = useLocale();
  const {
    items,
    isOpen,
    shippingOptionId,
    subtotalCents,
    shippingCents,
    totalCents,
    hasPhysicalItems,
    closeCart,
    setShippingOptionId,
    updateQuantity,
    removeItem,
  } = useCart();

  const [checkingOut, setCheckingOut] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const handleCheckout = async () => {
    if (items.length === 0 || checkingOut) return;
    setCheckingOut(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            inventoryId: i.inventoryId,
            sku: i.sku,
            quantity: i.quantity,
          })),
          shippingOptionId,
        }),
      });

      const data = (await res.json()) as {
        url?: string;
        error?: string;
        demoMode?: boolean;
      };

      if (!res.ok) {
        setErrorMsg(data.error || "Unable to start checkout. Please try again.");
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        setErrorMsg("Stripe session URL missing.");
      }
    } catch {
      setErrorMsg("Network error connecting to checkout endpoint.");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div className="flex-1" onClick={closeCart} />

      <div className="surface-light flex h-[100dvh] max-h-[100dvh] w-full max-w-md flex-col border-l border-[var(--line-on-light-strong)] shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--line-on-light)] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em]">
            <span className="status-dot bg-[var(--accent-emerald)]" />
            <span>
              {t.cart.title} ({items.reduce((a, b) => a + b.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="border border-[var(--line-on-light)] p-1.5 text-[var(--ink-on-light)] transition hover:border-[var(--accent-cobalt)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="mb-4 h-10 w-10 rounded-full border border-[var(--line-on-light-strong)]" />
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-light)]">
                {t.cart.emptyTitle}
              </p>
              <p className="mt-2 max-w-xs text-xs text-[var(--ink-on-light-muted)]">
                {t.cart.emptyDesc}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--line-on-light)]">
              {items.map((item) => (
                <li key={item.inventoryId} className="flex gap-4 py-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden border border-[var(--line-on-light)] bg-white p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.coverUrl}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[var(--ink-on-light-muted)]">
                          <span className={`status-dot ${ACCENT_DOT_CLASS[item.accentColor]}`} />
                          <span>{item.catalogNumber}</span>
                        </p>
                        <h3 className="mt-0.5 truncate text-base font-medium text-[var(--ink-on-light)]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[var(--ink-on-light-muted)]">
                          {item.artist} · {item.formatLabel}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.inventoryId)}
                        aria-label={`Remove ${item.title}`}
                        className="p-1 text-[var(--ink-on-light-faint)] hover:text-[var(--ink-on-light)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[var(--line-on-light)]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.inventoryId, -1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-[var(--ink-on-light)] hover:bg-[#E7E5DE]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[28px] text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.inventoryId, 1)}
                          disabled={item.quantity >= item.maxStock}
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-[var(--ink-on-light)] hover:bg-[#E7E5DE] disabled:opacity-35"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-medium tabular-nums">
                        {formatPrice(item.unitPriceCents * item.quantity, item.currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Shipping Region Estimator */}
          {items.length > 0 && hasPhysicalItems && (
            <div className="mt-6 border-t border-[var(--line-on-light)] pt-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-light-muted)]">
                {t.cart.shippingHeading}
              </p>
              <div className="space-y-2">
                {SHIPPING_OPTIONS.map((opt) => {
                  const selected = shippingOptionId === opt.id;
                  const freeUnlocked =
                    typeof opt.freeOverCents === "number" &&
                    subtotalCents >= opt.freeOverCents;
                  const localizedOpt = t.cart.shippingLabels[opt.id];

                  return (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-start justify-between gap-2 border px-3 py-2.5 text-xs transition sm:items-center sm:px-3.5 sm:py-3 sm:text-sm ${
                        selected
                          ? "border-[var(--accent-cobalt)] bg-[#ECEAE2]"
                          : "border-[var(--line-on-light)] hover:border-[var(--line-on-light-strong)]"
                      }`}
                    >
                      <span className="flex min-w-0 items-start gap-2.5 sm:items-center">
                        <input
                          type="radio"
                          name="shipping-option"
                          checked={selected}
                          onChange={() => setShippingOptionId(opt.id)}
                          className="mt-0.5 shrink-0 accent-[#0A0A0A] sm:mt-0"
                        />
                        <span className="min-w-0">
                          <span className="block font-medium leading-snug text-[var(--ink-on-light)]">
                            {localizedOpt?.label || opt.label}
                          </span>
                          <span className="block font-mono text-[11px] text-[var(--ink-on-light-muted)] sm:text-xs">
                            {localizedOpt?.eta || opt.eta}
                            {opt.freeOverCents
                              ? ` · ${t.cart.freeOver} ${formatPrice(opt.freeOverCents)}`
                              : ""}
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-xs tabular-nums sm:text-sm">
                        {freeUnlocked ? t.cart.free : formatPrice(opt.amountCents)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Summary & Stripe Checkout Button */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-[var(--line-on-light)] bg-[#EFECE5] px-4 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-6 sm:pt-5">
            <dl className="space-y-2 font-mono text-sm">
              <div className="flex justify-between text-[var(--ink-on-light-muted)]">
                <dt>{t.cart.subtotal}</dt>
                <dd className="tabular-nums">{formatPrice(subtotalCents)}</dd>
              </div>
              <div className="flex justify-between text-[var(--ink-on-light-muted)]">
                <dt>
                  {hasPhysicalItems ? t.cart.estimatedShipping : t.cart.digitalDelivery}
                </dt>
                <dd className="tabular-nums">
                  {shippingCents === 0 ? t.cart.complimentary : formatPrice(shippingCents)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[var(--line-on-light)] pt-2.5 text-base font-medium text-[var(--ink-on-light)]">
                <dt>{t.cart.total}</dt>
                <dd className="tabular-nums">{formatPrice(totalCents)}</dd>
              </div>
            </dl>

            {errorMsg && (
              <div className="mt-3 border border-[var(--accent-crimson)] bg-[#F7F6F2] px-3 py-2 font-mono text-[11px] text-[var(--ink-on-light)]">
                <span className="mr-2 status-dot bg-[var(--accent-crimson)]" />
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              disabled={checkingOut}
              onClick={handleCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 border border-[#0A0A0A] bg-[#0A0A0A] py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-[#F4F3EF] transition hover:border-[var(--accent-emerald)] disabled:opacity-50"
            >
              <span>{checkingOut ? t.cart.verifying : t.cart.checkoutCta}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <p className="mt-2.5 text-center font-mono text-[10px] text-[var(--ink-on-light-faint)]">
              {t.cart.footerNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
