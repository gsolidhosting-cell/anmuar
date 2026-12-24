"use client";

import React from "react";
import { usePathname } from "next/navigation";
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

export function Providers({
  children,
  settings,
  showDirectBag,
}: ProvidersProps) {
  const pathname = usePathname();
  const isSanityStudio = pathname?.startsWith("/studio-cms");

  return (
    <LocaleProvider>
      <AudioProvider>
        <CartProvider>
          {!isSanityStudio && (
            <SectionNav settings={settings} showDirectBag={showDirectBag} />
          )}
          {children}
          {!isSanityStudio && (
            <>
              <RecordDrawer enableDirectStore={settings.enableDirectStore} />
              {showDirectBag && <CartDrawer />}
              <PersistentAudioPlayer />
            </>
          )}
        </CartProvider>
      </AudioProvider>
    </LocaleProvider>
  );
}
