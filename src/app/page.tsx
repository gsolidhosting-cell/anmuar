import React from "react";
import {
  getCareContent,
  getEventDates,
  getPartnerLogos,
  getRecordsCatalogue,
  getSeoSettings,
  getSiteSettings,
  getSpacesContent,
  getStudioContent,
} from "@/lib/catalog";
import { HeroVideo } from "@/components/HeroVideo";
import { RecordsSection } from "@/components/RecordsSection";
import { SpacesSection } from "@/components/SpacesSection";
import { StudioSection } from "@/components/StudioSection";
import { CareSection } from "@/components/CareSection";
import { ContactForm } from "@/components/ContactForm";
import { MaintenanceScreen } from "@/components/MaintenanceScreen";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const resolvedParams = await searchParams;
  const isPreview = resolvedParams?.preview === "anmuar";

  const [
    seo,
    settings,
    records,
    spaces,
    partnerLogos,
    eventDates,
    studioProjects,
    careGuides,
  ] = await Promise.all([
    getSeoSettings(),
    getSiteSettings(),
    getRecordsCatalogue(),
    getSpacesContent(),
    getPartnerLogos(),
    getEventDates(),
    getStudioContent(),
    getCareContent(),
  ]);

  // Show sleek ANMUAR maintenance screen publicly while maintenanceMode is active
  // Bypass privately using /?preview=anmuar
  if (settings.maintenanceMode && !isPreview) {
    return <MaintenanceScreen settings={settings} />;
  }

  const baseUrl = (
    seo.canonicalUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://anmuar.com"
  ).replace(/\/+$/, "");

  const sameAs = [
    settings.soundcloudProfileUrl,
    settings.bandcampUrl,
    settings.beatportUrl,
    settings.instagramUrl,
  ].filter(Boolean);

  const jsonLd =
    seo.enableStructuredData !== false
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${baseUrl}/#organization`,
              name: seo.siteName || "ANMUAR",
              url: baseUrl,
              logo: `${baseUrl}/artworks/logo-dark.png`,
              description: seo.metaDescription,
              email: settings.contactEmail,
              sameAs,
            },
            {
              "@type": "WebSite",
              "@id": `${baseUrl}/#website`,
              url: baseUrl,
              name: seo.siteName || "ANMUAR",
              publisher: { "@id": `${baseUrl}/#organization` },
              inLanguage: ["en", "es"],
            },
            {
              "@type": "ItemList",
              name: "ANMUAR Records",
              itemListElement: records.map((rec, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "MusicAlbum",
                  name: `${rec.catalogNumber} — ${rec.title}`,
                  byArtist: { "@type": "MusicGroup", name: rec.artist },
                  image: rec.coverUrl.startsWith("http")
                    ? rec.coverUrl
                    : `${baseUrl}${rec.coverUrl}`,
                  datePublished: rec.releaseDate,
                  sameAs: [rec.smartLinkUrl, rec.bandcampUrl, rec.beatportUrl].filter(
                    Boolean
                  ),
                },
              })),
            },
          ],
        }
      : null;

  return (
    <main className="w-full overflow-x-clip">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <HeroVideo settings={settings} />

      <RecordsSection records={records} settings={settings} />

      <SpacesSection
        spaces={spaces}
        partnerLogos={partnerLogos}
        eventDates={eventDates}
        settings={settings}
      />

      {settings.showStudioSection && (
        <StudioSection settings={settings} projects={studioProjects} />
      )}

      <CareSection settings={settings} guides={careGuides} />

      <ContactForm settings={settings} />
    </main>
  );
}
