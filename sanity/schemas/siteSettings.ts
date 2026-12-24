import { defineType, defineField } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings, Hero & Global Channels",
  type: "document",
  groups: [
    { name: "hero", title: "Hero & Identity", default: true },
    { name: "store", title: "Store Mode (Digital vs Vinyl)" },
    { name: "channels", title: "Socials & Contact Desk" },
  ],
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site Title",
      type: "string",
      group: "hero",
      initialValue: "ANMUAR",
    }),
    defineField({
      name: "tagline",
      title: "SEO Tagline",
      type: "string",
      group: "hero",
      initialValue: "Animals · Music · Art — Independent Sound & Cultural Platform",
    }),
    defineField({
      name: "heroHeadlineEn",
      title: "Hero Headline (EN)",
      type: "string",
      group: "hero",
      initialValue: "Resonance, stillness, and physical archive.",
    }),
    defineField({
      name: "heroHeadlineEs",
      title: "Hero Headline (ES)",
      type: "string",
      group: "hero",
      initialValue: "Resonancia, quietud y archivo físico.",
    }),
    defineField({
      name: "heroSublineEn",
      title: "Hero Subtitle (EN)",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue: "Independent electronic label, spatial acoustics, and art platform.",
    }),
    defineField({
      name: "heroSublineEs",
      title: "Hero Subtitle (ES)",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue:
        "Sello independiente de música electrónica, curaduría acústica espacial y plataforma artística.",
    }),
    defineField({
      name: "heroVideoFile",
      title: "Upload Hero Video Clip (MP4 / WebM)",
      type: "file",
      group: "hero",
      options: { accept: "video/mp4,video/webm" },
      description: "Upload a short looping MP4 directly, or use an external URL below.",
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Or External Hero Video URL (MP4 / WebM)",
      type: "url",
      group: "hero",
      validation: (Rule) =>
        Rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
    }),
    defineField({
      name: "heroPosterImage",
      title: "Hero Poster Fallback Image",
      type: "image",
      group: "hero",
      options: { hotspot: true },
    }),
    defineField({
      name: "enableDirectStore",
      title: "Enable Direct Physical Vinyl Bag & Stripe Checkout",
      type: "boolean",
      group: "store",
      initialValue: false,
      description:
        "Keep OFF while selling digital releases via Bandcamp/Beatport/distributor. Turn ON when selling physical vinyl or merch directly via Stripe.",
    }),
    defineField({
      name: "soundcloudProfileUrl",
      title: "SoundCloud Profile URL",
      type: "url",
      group: "channels",
      initialValue: "https://soundcloud.com/anmuar-records",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
      group: "channels",
      initialValue: "https://instagram.com",
    }),
    defineField({
      name: "bandcampUrl",
      title: "Bandcamp Label URL",
      type: "url",
      group: "channels",
      initialValue: "https://bandcamp.com",
    }),
    defineField({
      name: "beatportUrl",
      title: "Beatport Label URL",
      type: "url",
      group: "channels",
      initialValue: "https://www.beatport.com",
    }),
    defineField({
      name: "discogsUrl",
      title: "Discogs Label URL",
      type: "url",
      group: "channels",
      initialValue: "https://discogs.com",
    }),
    defineField({
      name: "residentAdvisorUrl",
      title: "Resident Advisor (RA) URL",
      type: "url",
      group: "channels",
      initialValue: "https://ra.co",
    }),
    defineField({
      name: "contactEmail",
      title: "General Contact Email",
      type: "string",
      group: "channels",
      initialValue: "hello@anmuar.com",
    }),
    defineField({
      name: "bookingEmail",
      title: "Booking & Curation Email",
      type: "string",
      group: "channels",
      initialValue: "booking@anmuar.com",
    }),
    defineField({
      name: "pressEmail",
      title: "Press & Distribution Email",
      type: "string",
      group: "channels",
      initialValue: "press@anmuar.com",
    }),
    defineField({
      name: "location",
      title: "Base Location",
      type: "string",
      group: "channels",
      initialValue: "Madrid · Barcelona · Lisbon",
    }),
    defineField({
      name: "demosRuleEn",
      title: "Demo Submission Rule (EN)",
      type: "string",
      group: "channels",
      initialValue:
        "Demos: private SoundCloud links with downloads enabled only (no MP3 attachments).",
    }),
    defineField({
      name: "demosRuleEs",
      title: "Demo Submission Rule (ES)",
      type: "string",
      group: "channels",
      initialValue:
        "Demos: únicamente enlaces privados de SoundCloud con descarga habilitada (no aceptamos adjuntos MP3).",
    }),
  ],
  preview: {
    prepare() {
      return { title: "ANMUAR — Global Site Settings & Hero" };
    },
  },
});
