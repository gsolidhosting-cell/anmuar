import { defineType, defineField } from "sanity";

export const ACCENT_COLOR_OPTIONS = [
  { title: "Cobalt Blue (Active / Pre-listen)", value: "cobalt" },
  { title: "Acid Ochre (Limited / Preorder)", value: "ochre" },
  { title: "Crimson Red (Alert / Live / Sold Out)", value: "crimson" },
  { title: "Emerald Green (In Stock / Live Feed)", value: "emerald" },
  { title: "Magenta Lilac (Special Series / Archive)", value: "magenta" },
];

export const recordSchema = defineType({
  name: "record",
  title: "Records (Vinyl & Digital Catalogue)",
  type: "document",
  fields: [
    defineField({
      name: "catalogNumber",
      title: "Catalog Reference",
      type: "string",
      description: "Archival catalogue number, e.g. ANM-052",
      validation: (Rule) =>
        Rule.required().regex(/^ANM-\d{3}[A-Z]?$/, {
          name: "ANM-XXX",
        }),
    }),
    defineField({
      name: "sku",
      title: "SKU (Supabase Inventory Key)",
      type: "string",
      description: "Must match inventory.sku in Supabase, e.g. ANM-052-LP",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "catalogNumber", maxLength: 64 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Release Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "artist",
      title: "Artist / Collective",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "format",
      title: "Format",
      type: "string",
      options: {
        list: [
          { title: "LP", value: "LP" },
          { title: '12"', value: '12"' },
          { title: "Limited Edition", value: "limited" },
          { title: "Digital", value: "digital" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "formatLabel",
      title: "Format Label",
      type: "string",
      description: 'e.g. "180g Gatefold LP", "12\\" Heavyweight Vinyl"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "editionNote",
      title: "Edition Note",
      type: "string",
      description: 'Optional pressing note, e.g. "Hand-numbered 300 copies"',
    }),
    defineField({
      name: "releaseDate",
      title: "Release Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Artwork",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "cobalt",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Editorial Notes",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pressingDetails",
      title: "Pressing & Mastering Specs",
      type: "string",
      description: 'e.g. "Mastered at Calyx Berlin · Cut at 45 RPM · Recycled 180g compound"',
    }),
    defineField({
      name: "soundcloudUrl",
      title: "SoundCloud Stream URL (Optional)",
      type: "url",
      description: "Full SoundCloud track or set permalink for SoundCloudBridge playback",
    }),
    defineField({
      name: "tracklist",
      title: "Tracklist & Audio Previews",
      type: "array",
      of: [
        {
          type: "object",
          name: "track",
          fields: [
            defineField({
              name: "position",
              title: "Side / Position",
              type: "string",
              description: "e.g. A1, A2, B1",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Track Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "duration",
              title: "Duration (MM:SS)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "durationSec",
              title: "Duration (seconds)",
              type: "number",
              validation: (Rule) => Rule.required().min(1),
            }),
            defineField({
              name: "previewUrl",
              title: "Preview Audio URL (MP3/WAV)",
              type: "url",
              validation: (Rule) =>
                Rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
            }),
            defineField({
              name: "bpm",
              title: "BPM",
              type: "number",
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "position" },
            prepare({ title, subtitle }) {
              return { title: `${subtitle ?? ""} — ${title ?? ""}` };
            },
          },
        },
      ],
    }),
    defineField({
      name: "featured",
      title: "Highlight in Home Hero",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 100,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Catalog Reference (Newest)",
      name: "catalogDesc",
      by: [{ field: "catalogNumber", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      artist: "artist",
      catalogNumber: "catalogNumber",
      media: "coverImage",
    },
    prepare({ title, artist, catalogNumber, media }) {
      return {
        title: `${catalogNumber ?? "ANM"} — ${title ?? "Untitled"}`,
        subtitle: artist,
        media,
      };
    },
  },
});
