"use client";

import React, { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { SiteSettings } from "@/types/anmuar";
import { AudioProvider } from "@/context/AudioContext";
import { CartProvider } from "@/context/CartContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { SectionNav } from "@/components/SectionNav";
import { PersistentAudioPlayer } from "@/components/PersistentAudioPlayer";
import { CartDrawer } from "@/components/CartDrawer";
import { RecordDrawer } from "@/components/RecordDrawer";

interface ProvidersProps {
  children: React.ReactNode;
  settings: SiteSettings;
  showDirectBag: boolean;
}

function SiteChrome({
  settings,
  showDirectBag,
  children,
}: ProvidersProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isCmsRoute =
    pathname?.startsWith("/cms") || pathname?.startsWith("/studio-cms");
  const isHome = pathname === "/";
  const isPreview = searchParams?.get("preview") === "anmuar";
  const hideForMaintenance =
    isHome && Boolean(settings.maintenanceMode) && !isPreview;

  const showChrome = !isCmsRoute && !hideForMaintenance;

  return (
    <>
      {showChrome && (
        <SectionNav settings={settings} showDirectBag={showDirectBag} />
      )}
      {children}
      {showChrome && (
        <>
          <RecordDrawer enableDirectStore={settings.enableDirectStore} />
          {showDirectBag && <CartDrawer />}
          <PersistentAudioPlayer />
        </>
      )}
    </>
  );
}

export function Providers({
  children,
  settings,
  showDirectBag,
}: ProvidersProps) {
  return (
    <LocaleProvider>
      <AudioProvider>
        <CartProvider>
          <Suspense fallback={children}>
            <SiteChrome settings={settings} showDirectBag={showDirectBag}>
              {children}
            </SiteChrome>
          </Suspense>
        </CartProvider>
      </AudioProvider>
    </LocaleProvider>
  );
}
