import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/Providers";
import { getRecordsCatalogue, getSiteSettings } from "@/lib/catalog";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anmuar.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ANMUAR — Records, Spaces, Studio & Care",
    template: "%s · ANMUAR",
  },
  description:
    "Independent creative platform for electronic music, vinyl editions, spatial acoustic curation, sonic direction, and animal stewardship.",
  keywords: [
    "ANMUAR",
    "electronic music label",
    "vinyl catalogue",
    "deep minimal",
    "spatial acoustics",
    "sonic direction",
    "SoundCloud archive",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ANMUAR",
    title: "ANMUAR — Animals · Music · Art",
    description:
      "Independent record label, physical vinyl archive, spatial sound curation, and editorial studio.",
    images: [
      {
        url: "/artworks/anmuar3.jpg",
        width: 800,
        height: 800,
        alt: "ANMUAR Circular Edition Study",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ANMUAR — Records, Spaces, Studio & Care",
    description:
      "Independent electronic music platform, heavyweight vinyl catalogue, and acoustic curation.",
    images: ["/artworks/anmuar3.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/artworks/logo.jpg",
    apple: "/artworks/logo.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, records] = await Promise.all([
    getSiteSettings(),
    getRecordsCatalogue(),
  ]);

  const showDirectBag =
    settings.enableDirectStore ||
    records.some(
      (r) => r.purchaseMode === "direct_vinyl" || r.purchaseMode === "both"
    );

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <Providers settings={settings} showDirectBag={showDirectBag}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
