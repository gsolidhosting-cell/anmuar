import React from "react";
import {
  getCareContent,
  getEventDates,
  getPartnerLogos,
  getRecordsCatalogue,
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
    settings,
    records,
    soundcloudItems,
    spaces,
    partnerLogos,
    eventDates,
    studioProjects,
    careGuides,
  ] = await Promise.all([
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

  return (
    <main className="w-full overflow-x-clip">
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
