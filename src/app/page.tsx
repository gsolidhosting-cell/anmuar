import React from "react";
import {
  getCareContent,
  getEventDates,
  getPartnerLogos,
  getRecordsCatalogue,
  getSeoSettings,
  getSiteSettings,
  getSoundCloudInitialArchive,
  getSpacesContent,
  getStudioContent,
} from "@/lib/catalog";
import { HeroVideo } from "@/components/HeroVideo";
import { RecordsSection } from "@/components/RecordsSection";
import { SpacesSection } from "@/components/SpacesSection";
import { StudioSection } from "@/components/StudioSection";
import { CareSection } from "@/components/CareSection";
import { ContactForm } from "@/components/ContactForm";

export const revalidate = 60;

export default async function HomePage() {
  const [
    seo,
    settings,
    records,
    soundcloudItems,
    spaces,
    partnerLogos,
    eventDates,
    studioProjects,
    careGuides,
  ] = await Promise.all([
    getSeoSettings(),
    getSiteSettings(),
    getRecordsCatalogue(),
    getSoundCloudInitialArchive(),
    getSpacesContent(),
    getPartnerLogos(),
    getEventDates(),
    getStudioContent(),
    getCareContent(),
  ]);

  const featuredRecord = records.find((r) => r.featured) ?? records[0];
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
    settings.discogsUrl,
    settings.residentAdvisorUrl,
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
              alternateName: seo.companyName || "ANMUAR — Animals · Music · Art",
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
              name: "ANMUAR Records Catalogue",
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
                  sameAs: [
                    rec.bandcampUrl,
                    rec.beatportUrl,
                    rec.spotifyUrl,
                    rec.soundcloudUrl,
                    rec.discogsUrl,
                  ].filter(Boolean),
                },
              })),
            },
            ...eventDates.map((ev) => ({
              "@type": "MusicEvent",
              name: ev.title,
              location: {
                "@type": "Place",
                name: ev.venue,
                address: ev.city,
              },
              url: ev.ticketUrl,
              organizer: { "@id": `${baseUrl}/#organization` },
            })),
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
      <HeroVideo settings={settings} featuredRecord={featuredRecord} />

      <RecordsSection
        records={records}
        initialSoundCloudItems={soundcloudItems}
        soundcloudProfileUrl={settings.soundcloudProfileUrl}
        enableDirectStore={settings.enableDirectStore}
      />

      <SpacesSection
        spaces={spaces}
        partnerLogos={partnerLogos}
        eventDates={eventDates}
      />

      <StudioSection projects={studioProjects} />

      <CareSection guides={careGuides} />

      <ContactForm settings={settings} />
    </main>
  );
}
