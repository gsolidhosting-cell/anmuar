"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/anmuar";
import { useCart } from "@/context/CartContext";
import { useAudio } from "@/context/AudioContext";
import { useLocale } from "@/context/LocaleContext";

function SocialIcons({
  settings,
  className = "",
}: {
  settings: SiteSettings;
  className?: string;
}) {
  const iconClass =
    "text-[var(--ink-on-dark-muted)] opacity-70 transition duration-200 hover:text-[var(--ink-on-dark)] hover:opacity-100";

  return (
    <div className={`flex items-center gap-4 ${className}`} aria-label="Social links">
      {/* SoundCloud */}
      {settings.soundcloudProfileUrl && (
        <a
          href={settings.soundcloudProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="SoundCloud"
          title="SoundCloud"
          className={iconClass}
        >
          <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 15v-2" />
            <path d="M6 16v-5" />
            <path d="M9 16V9" />
            <path d="M12 16V8.5a4.5 4.5 0 0 1 7.6 2.1A3.2 3.2 0 0 1 18.8 16H12Z" />
          </svg>
        </a>
      )}

      {/* Instagram */}
      {settings.instagramUrl && (
        <a
          href={settings.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className={iconClass}
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        </a>
      )}

      {/* Bandcamp */}
      {settings.bandcampUrl && (
        <a
          href={settings.bandcampUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bandcamp"
          title="Bandcamp"
          className={iconClass}
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" aria-hidden="true">
            <polygon points="3,17 9.5,7 21,7 14.5,17" />
          </svg>
        </a>
      )}

      {/* Beatport */}
      {settings.beatportUrl && (
        <a
          href={settings.beatportUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Beatport"
          title="Beatport"
          className={`${iconClass} font-mono text-[13px] font-medium tracking-[0.06em] leading-none`}
        >
          BP
        </a>
      )}

      {/* Discogs */}
      {settings.discogsUrl && (
        <a
          href={settings.discogsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discogs"
          title="Discogs"
          className={iconClass}
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="2.2" />
            <path d="M12 6a6 6 0 0 1 5.2 3" />
          </svg>
        </a>
      )}

      {/* Resident Advisor (RA) */}
      {settings.residentAdvisorUrl && (
        <a
          href={settings.residentAdvisorUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resident Advisor"
          title="Resident Advisor"
          className={`${iconClass} font-mono text-[13px] font-medium tracking-[0.06em] leading-none`}
        >
          RA
        </a>
      )}
    </div>
  );
}

interface SectionNavProps {
  settings: SiteSettings;
  showDirectBag: boolean;
}

export function SectionNav({ settings, showDirectBag }: SectionNavProps) {
  const { itemCount, openCart } = useCart();
  const { isPlaying } = useAudio();
  const { locale, setLocale, t } = useLocale();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: "records", label: t.nav.records, href: "/#records" },
    { id: "spaces", label: t.nav.spaces, href: "/#spaces" },
    { id: "studio", label: t.nav.studio, href: "/#studio" },
    { id: "care", label: t.nav.care, href: "/#care" },
    { id: "contact", label: t.nav.contact, href: "/#contact" },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", "records", "spaces", "studio", "care", "contact"];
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
      <div className="mx-auto flex h-[var(--nav-height)] max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-10">
        {/* Official Wordmark Logo */}
        <Link
          href="/#hero"
          onClick={() => setMobileOpen(false)}
          aria-label="anmuar home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/artworks/logo-light.png"
            alt="anmuar"
            className="h-5 w-auto object-contain opacity-95 transition group-hover:opacity-100 sm:h-6"
          />
          {isPlaying && (
            <span
              className="status-dot bg-[var(--accent-emerald)] animate-live-dot"
              title="Audio playing"
            />
          )}
        </Link>

        {/* Minimalist Desktop Navigation */}
        <nav aria-label="Primary sections" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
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

        {/* Social Icons + EN/ES Switcher + Optional Direct Vinyl Bag & Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <SocialIcons settings={settings} className="hidden lg:flex" />

          <span
            className="hidden h-3.5 w-px bg-[var(--line-on-dark)] lg:block"
            aria-hidden="true"
          />

          {/* Subtle EN / ES Language Switcher (English primary) */}
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] sm:gap-1.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`border-b pb-0.5 transition ${
                locale === "en"
                  ? "border-[var(--accent-cobalt)] text-[var(--ink-on-dark)]"
                  : "border-transparent text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
              }`}
            >
              EN
            </button>
            <span className="text-[var(--ink-on-dark-faint)]">/</span>
            <button
              type="button"
              onClick={() => setLocale("es")}
              aria-pressed={locale === "es"}
              className={`border-b pb-0.5 transition ${
                locale === "es"
                  ? "border-[var(--accent-cobalt)] text-[var(--ink-on-dark)]"
                  : "border-transparent text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
              }`}
            >
              ES
            </button>
          </div>

          {showDirectBag && (
            <>
              <span
                className="hidden h-3.5 w-px bg-[var(--line-on-dark)] sm:block"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={openCart}
                aria-label={`${t.nav.bag}, ${itemCount}`}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-on-dark)] transition hover:opacity-75 sm:gap-2 sm:text-xs sm:tracking-[0.2em]"
              >
                {itemCount > 0 && (
                  <span className="status-dot bg-[var(--accent-emerald)]" />
                )}
                <span>{t.nav.bag}</span>
                <span className="tabular-nums text-[var(--ink-on-dark-muted)]">
                  ({itemCount})
                </span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[var(--ink-on-dark)] md:hidden"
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
            {navItems.map((item) => {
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

          <div className="mt-6 flex items-center justify-between border-t border-[var(--line-on-dark)] pt-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-faint)]">
              {t.nav.channels}
            </span>
            <SocialIcons settings={settings} />
          </div>
        </nav>
      )}
    </header>
  );
}
