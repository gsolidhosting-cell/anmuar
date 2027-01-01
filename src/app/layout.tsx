import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import { AnalyticsAndPixels } from "@/components/AnalyticsAndPixels";
import {
  getRecordsCatalogue,
  getSeoSettings,
  getSiteSettings,
} from "@/lib/catalog";
import "./globals.css";

// Closest open-source geometric neo-grotesque twin to Roobert Regular (400) & Medium (500)
const roobertFallback = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roobert",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings();
  const fallbackUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anmuar.com";
  let metadataBase: URL;
  try {
    metadataBase = new URL(seo.canonicalUrl || fallbackUrl);
  } catch {
    metadataBase = new URL(fallbackUrl);
  }

  const keywords = seo.keywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  return {
    metadataBase,
    title: {
      default: seo.metaTitle || "ANMUAR — Records, Spaces, Studio & Care",
      template: `%s · ${seo.siteName || "ANMUAR"}`,
    },
    description: seo.metaDescription,
    keywords,
    openGraph: {
      type: "website",
      url: seo.canonicalUrl || fallbackUrl,
      siteName: seo.siteName || "ANMUAR",
      title: seo.metaTitle || "ANMUAR — Animals · Music · Art",
      description: seo.metaDescription,
      images: [
        {
          url: seo.ogImageUrl || "/artworks/anmuar3.jpg",
          width: 1200,
          height: 630,
          alt: seo.companyName || "ANMUAR",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: [seo.ogImageUrl || "/artworks/anmuar3.jpg"],
    },
    alternates: {
      canonical: seo.canonicalUrl || fallbackUrl,
    },
    verification: seo.googleSiteVerification
      ? { google: seo.googleSiteVerification.trim() }
      : undefined,
    icons: {
      icon: "/artworks/logo.jpg",
      apple: "/artworks/logo.jpg",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#F4F3EF",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [seo, settings, records] = await Promise.all([
    getSeoSettings(),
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
      className={`${roobertFallback.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500&display=swap"
        />
      </head>
      <body className="antialiased">
        <AnalyticsAndPixels seo={seo} />
        <Providers settings={settings} showDirectBag={showDirectBag}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
