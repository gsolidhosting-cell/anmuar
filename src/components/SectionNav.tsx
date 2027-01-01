"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/anmuar";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";

interface SectionNavProps {
  settings: SiteSettings;
  showDirectBag: boolean;
}

export function SectionNav({ settings, showDirectBag }: SectionNavProps) {
  const { itemCount, openCart } = useCart();
  const { locale, setLocale, t } = useLocale();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: "records", label: t.nav.records, href: "/#records" },
    { id: "space", label: t.nav.space, href: "/#space" },
    ...(settings.showStudioSection
      ? [{ id: "studio", label: t.nav.studio, href: "/#studio" }]
      : []),
    { id: "care", label: t.nav.care, href: "/#care" },
    { id: "contact", label: t.nav.contact, href: "/#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", "records", "space", "studio", "care", "contact"];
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
          ? "border-b border-[var(--line-on-dark)] bg-[#F4F3EF]/95 backdrop-blur-md"
          : "border-b border-transparent bg-[#F4F3EF]/90 backdrop-blur-xs"
      }`}
    >
      <div className="mx-auto grid h-[var(--nav-height)] max-w-[1440px] grid-cols-2 items-center px-5 sm:px-10 md:grid-cols-3">
        {/* Left: Official Dark ANMUAR Logo on Warm Off-White */}
        <Link
          href="/#hero"
          onClick={() => setMobileOpen(false)}
          aria-label="ANMUAR home"
          className="inline-flex w-fit items-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/artworks/logo-dark.png"
            alt="anmuar"
            className="h-5 w-auto object-contain opacity-95 transition hover:opacity-75 sm:h-[22px]"
          />
        </Link>

        {/* Center: Clean Editorial Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center justify-center gap-8 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`text-[13px] font-medium tracking-[0.02em] transition ${
                  isActive
                    ? "text-[var(--ink-on-dark)]"
                    : "text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Switcher (English / Spanish) + Optional Future Bag & Mobile Menu */}
        <div className="flex items-center justify-end gap-4 sm:gap-5">
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex items-center gap-1.5 text-[12px] tracking-[0.02em] sm:text-[13px]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`transition ${
                locale === "en"
                  ? "text-[var(--ink-on-dark)]"
                  : "text-[var(--ink-on-dark-faint)] hover:text-[var(--ink-on-dark)]"
              }`}
            >
              <span className="hidden sm:inline">English</span>
              <span className="sm:hidden">EN</span>
            </button>
            <span className="text-[var(--ink-on-dark-faint)]">/</span>
            <button
              type="button"
              onClick={() => setLocale("es")}
              aria-pressed={locale === "es"}
              className={`transition ${
                locale === "es"
                  ? "text-[var(--ink-on-dark)]"
                  : "text-[var(--ink-on-dark-faint)] hover:text-[var(--ink-on-dark)]"
              }`}
            >
              <span className="hidden sm:inline">Spanish</span>
              <span className="sm:hidden">ES</span>
            </button>
          </div>

          {showDirectBag && (
            <button
              type="button"
              onClick={openCart}
              aria-label={`${t.nav.bag}, ${itemCount}`}
              className="inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-on-dark)] transition hover:opacity-75"
            >
              <span>{t.nav.bag}</span>
              <span className="tabular-nums text-[var(--ink-on-dark-muted)]">
                ({itemCount})
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center text-[var(--ink-on-dark)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="border-t border-[var(--line-on-dark)] bg-[#F4F3EF] px-5 py-6 md:hidden"
        >
          <ul className="divide-y divide-[var(--line-on-dark)]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-4 text-base font-medium tracking-[-0.01em] transition ${
                      isActive
                        ? "text-[var(--ink-on-dark)]"
                        : "text-[var(--ink-on-dark-muted)]"
                    }`}
                  >
                    {item.label}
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
