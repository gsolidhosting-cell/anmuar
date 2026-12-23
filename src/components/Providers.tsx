"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AudioProvider } from "@/context/AudioContext";
import { CartProvider } from "@/context/CartContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { SectionNav } from "@/components/SectionNav";
import { PersistentAudioPlayer } from "@/components/PersistentAudioPlayer";
import { CartDrawer } from "@/components/CartDrawer";
import { RecordDrawer } from "@/components/RecordDrawer";

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isSanityStudio = pathname?.startsWith("/studio-cms");

  return (
    <LocaleProvider>
      <AudioProvider>
        <CartProvider>
          {!isSanityStudio && <SectionNav />}
          {children}
          {!isSanityStudio && (
            <>
              <RecordDrawer />
              <CartDrawer />
              <PersistentAudioPlayer />
            </>
          )}
        </CartProvider>
      </AudioProvider>
    </LocaleProvider>
  );
}
