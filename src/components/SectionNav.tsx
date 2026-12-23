"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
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
  const { isPlaying } = useAudio();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#0A0A0A]/90 backdrop-blur-md"
          : "bg-gradient-to-b from-[#0A0A0A]/75 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[var(--nav-height)] max-w-[1440px] items-center justify-between px-5 sm:px-10">
        {/* Official Wordmark Logo */}
        <Link
          href="/#hero"
          onClick={() => setMobileOpen(false)}
          aria-label="anmuar home"
          className="group flex items-center gap-3"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/artworks/logo-light.png"
            alt="anmuar"
            className="h-6 w-auto object-contain opacity-95 transition group-hover:opacity-100"
          />
          {isPlaying && (
            <span
              className="status-dot bg-[var(--accent-emerald)] animate-live-dot"
              title="Audio playing"
            />
          )}
        </Link>

        {/* Minimalist Desktop Navigation */}
        <nav aria-label="Primary sections" className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group flex items-center gap-2 py-1 font-mono text-xs uppercase tracking-[0.2em] transition ${
                  isActive
                    ? "text-[var(--ink-on-dark)]"
                    : "text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                }`}
              >
                <span
                  className={`status-dot transition ${
                    isActive
                      ? "bg-[var(--accent-cobalt)] opacity-100"
                      : "bg-[var(--accent-cobalt)] opacity-0 group-hover:opacity-50"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Minimalist Bag & Mobile Trigger */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open vinyl bag, ${itemCount} items`}
            className="inline-flex items-center gap-2 py-1 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-dark)] transition hover:opacity-75"
          >
            {itemCount > 0 && (
              <span className="status-dot bg-[var(--accent-emerald)]" />
            )}
            <span>Bag</span>
            <span className="tabular-nums text-[var(--ink-on-dark-muted)]">
              ({itemCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center text-[var(--ink-on-dark)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 1px Chromatic Gradient Thread */}
      <div
        className={`chromatic-thread transition-opacity duration-300 ${
          scrolled || mobileOpen ? "opacity-80" : "opacity-35"
        }`}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="max-h-[calc(100dvh-var(--nav-height))] overflow-y-auto border-b border-[var(--line-on-dark)] bg-[#0A0A0A]/98 px-5 py-6 md:hidden"
        >
          <ul className="divide-y divide-[var(--line-on-dark)]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 font-mono text-sm uppercase tracking-[0.22em] text-[var(--ink-on-dark)]"
                  >
                    <span>{item.label}</span>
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
