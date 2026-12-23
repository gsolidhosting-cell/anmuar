"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAudio } from "@/context/AudioContext";

const NAV_ITEMS = [
  { id: "records", label: "Records", href: "/#records" },
  { id: "spaces", label: "Spaces", href: "/#spaces" },
  { id: "studio", label: "Studio", href: "/#studio" },
  { id: "care", label: "Care", href: "/#care" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export function SectionNav() {
  const { itemCount, openCart } = useCart();
  const { isPlaying, currentTrack } = useAudio();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_ITEMS.map((n) => n.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[#0A0A0A]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[var(--nav-height)] max-w-[1440px] items-center justify-between px-4 sm:px-8">
        {/* Brand Mark */}
        <Link
          href="/#hero"
          onClick={() => setMobileOpen(false)}
          aria-label="anmuar home"
          className="group flex items-center gap-3 text-[var(--ink-on-dark)]"
        >
          <span
            className="relative flex h-5 w-5 items-center justify-center rounded-full border border-[var(--line-on-dark-strong)] transition group-hover:border-[var(--accent-cobalt)]"
            aria-hidden="true"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPlaying
                  ? "bg-[var(--accent-emerald)] animate-live-dot"
                  : "bg-[var(--ink-on-dark)]"
              }`}
            />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/artworks/logo-light.png"
            alt="anmuar"
            className="h-6 w-auto object-contain transition opacity-95 group-hover:opacity-100"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary sections" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group relative flex items-center gap-2 py-1 font-mono text-xs uppercase tracking-[0.18em] transition ${
                  isActive
                    ? "text-[var(--ink-on-dark)]"
                    : "text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                }`}
              >
                <span
                  className={`status-dot transition ${
                    isActive
                      ? "bg-[var(--accent-cobalt)] opacity-100"
                      : "bg-[var(--accent-cobalt)] opacity-0 group-hover:opacity-60"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-3">
          {currentTrack && (
            <span className="hidden items-center gap-2 border border-[var(--line-on-dark)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--ink-on-dark-muted)] xl:inline-flex">
              <span
                className={`status-dot ${
                  isPlaying ? "bg-[var(--accent-emerald)] animate-live-dot" : "bg-[var(--ink-on-dark-faint)]"
                }`}
              />
              <span className="max-w-[150px] truncate">{currentTrack.catalogRef || "ON AIR"}</span>
            </span>
          )}

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open vinyl bag, ${itemCount} items`}
            className="inline-flex items-center gap-2 border border-[var(--line-on-dark-strong)] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-emerald)]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag</span>
            <span className="tabular-nums">({itemCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--line-on-dark)] text-[var(--ink-on-dark)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* 1px Chromatic Gradient Thread under Top Navigation */}
      <div className="chromatic-thread" aria-hidden="true" />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="max-h-[calc(100dvh-var(--nav-height))] overflow-y-auto border-b border-[var(--line-on-dark)] bg-[#0A0A0A] px-4 py-6 md:hidden"
        >
          <ul className="divide-y divide-[var(--line-on-dark)]">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 font-mono text-sm uppercase tracking-[0.2em] text-[var(--ink-on-dark)]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs text-[var(--ink-on-dark-faint)]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`status-dot ${
                        isActive ? "bg-[var(--accent-cobalt)]" : "bg-transparent"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
