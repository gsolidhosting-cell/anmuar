"use client";

import React, { useEffect, useRef, useState } from "react";
import type { SiteSettings } from "@/types/anmuar";
import { useLocale } from "@/context/LocaleContext";

interface HeroVideoProps {
  settings: SiteSettings;
}

/**
 * Minimalist Monochrome Hero:
 * - Full-width black & white video loop (autoplay, muted, zero overlays/buttons)
 * - Centered ANMUAR emblem inside a clean white circle
 * - Quiet editorial introduction below with generous whitespace
 */
export function HeroVideo({ settings }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { locale } = useLocale();
  const [reducedMotion, setReducedMotion] = useState(false);

  const hasVideo = Boolean(settings.heroVideoUrl);

  const introText =
    locale === "es"
      ? settings.homeIntroEs || settings.homeIntroEn || settings.manifesto
      : settings.homeIntroEn || settings.manifesto;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        videoRef.current?.pause();
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!hasVideo || reducedMotion) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.play().catch(() => {});
  }, [hasVideo, reducedMotion]);

  return (
    <section id="hero" className="surface-dark pt-[var(--nav-height)]">
      {/* Full-Width Black & White Video Canvas on Charcoal #101010 */}
      <div className="relative flex h-[74svh] min-h-[440px] w-full items-center justify-center overflow-hidden bg-[#101010] sm:h-[82svh]">
        <div className="pointer-events-none absolute inset-0 z-0">
          {hasVideo ? (
            <video
              ref={videoRef}
              autoPlay={!reducedMotion}
              loop
              muted
              playsInline
              preload="auto"
              poster={settings.heroPosterUrl}
              className="h-full w-full object-cover grayscale contrast-[1.06] opacity-80"
            >
              <source src={settings.heroVideoUrl} type="video/mp4" />
            </video>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={settings.heroPosterUrl}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover grayscale contrast-[1.06] opacity-80"
            />
          )}
          <div
            className="absolute inset-0 bg-[#101010]/25"
            aria-hidden="true"
          />
        </div>

        {/* Centered ANMUAR Logo on Crisp White Circle */}
        <div className="relative z-10 flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-sm sm:h-48 sm:w-48">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/artworks/logo-dark.png"
            alt="ANMUAR"
            className="w-28 object-contain sm:w-32"
          />
        </div>
      </div>

      {/* Quiet Editorial Introduction Below the Video */}
      {introText && (
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 sm:py-32">
          <p className="mx-auto max-w-2xl text-justify text-lg font-normal leading-[1.65] tracking-[-0.01em] text-[var(--ink-on-dark)] sm:text-xl sm:leading-[1.6]">
            {introText}
          </p>
        </div>
      )}
    </section>
  );
}
