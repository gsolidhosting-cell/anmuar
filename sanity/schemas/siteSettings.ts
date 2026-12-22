import { defineType, defineField } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site Title",
      type: "string",
      initialValue: "ANMUAR",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      initialValue: "Animals · Music · Art — Independent Sound & Cultural Platform",
    }),
    defineField({
      name: "manifesto",
      title: "Hero Manifesto",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Hero Full-Bleed Video URL (MP4/WebM)",
      type: "url",
      validation: (Rule) =>
        Rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
    }),
    defineField({
      name: "heroPosterImage",
      title: "Hero Poster Fallback Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "soundcloudProfileUrl",
      title: "SoundCloud Profile URL",
      type: "url",
      initialValue: "https://soundcloud.com/anmuar-records",
    }),
    defineField({
      name: "contactEmail",
      title: "General Contact Email",
      type: "string",
      initialValue: "hello@anmuar.com",
    }),
    defineField({
      name: "bookingEmail",
      title: "Booking & Curation Email",
      type: "string",
      initialValue: "booking@anmuar.com",
    }),
    defineField({
      name: "pressEmail",
      title: "Press & Distribution Email",
      type: "string",
      initialValue: "press@anmuar.com",
    }),
    defineField({
      name: "location",
      title: "Base Location",
      type: "string",
      initialValue: "Madrid · Barcelona · Lisbon",
    }),
  ],
  preview: {
    prepare() {
      return { title: "ANMUAR — Global Site Settings" };
    },
  },
});
