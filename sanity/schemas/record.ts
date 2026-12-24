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
  title: "Records (Digital & Vinyl Catalogue)",
  type: "document",
  groups: [
    { name: "editorial", title: "Editorial & Artwork", default: true },
    { name: "stores", title: "Purchase Mode & Digital Stores" },
    { name: "audio", title: "Tracklist & Audio Previews" },
    { name: "spanish", title: "Spanish Translation (ES)" },
  ],
  fields: [
    defineField({
      name: "catalogNumber",
      title: "Catalog Reference",
      type: "string",
      group: "editorial",
      description: "Archival catalogue number, e.g. ANM-052",
      validation: (Rule) =>
        Rule.required().regex(/^ANM-\d{3}[A-Z]?$/, { name: "ANM-XXX" }),
    }),
    defineField({
      name: "sku",
      title: "SKU (Supabase Inventory Key — Optional for Digital-Only)",
      type: "string",
      group: "stores",
      description: "Matches inventory.sku in Supabase when selling physical vinyl directly (e.g. ANM-052-LP)",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "purchaseMode",
      title: "Purchase Mode",
      type: "string",
      group: "stores",
      options: {
        list: [
          { title: "External Digital Stores (Bandcamp / Beatport / Distributor)", value: "external_digital" },
          { title: "Direct Physical Vinyl (Cart + Stripe Checkout)", value: "direct_vinyl" },
          { title: "Hybrid (Both Direct Vinyl + Digital Stores)", value: "both" },
        ],
        layout: "radio",
      },
      initialValue: "external_digital",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "editorial",
      options: { source: "catalogNumber", maxLength: 64 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Release Title",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "artist",
      title: "Artist / Collective",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "format",
      title: "Format",
      type: "string",
      group: "editorial",
      options: {
        list: [
          { title: "Digital", value: "digital" },
          { title: "LP", value: "LP" },
          { title: '12"', value: '12"' },
          { title: "Limited Edition", value: "limited" },
        ],
        layout: "radio",
      },
      initialValue: "digital",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "formatLabel",
      title: "Format Label (EN)",
      type: "string",
      group: "editorial",
      description: 'e.g. "Digital EP · 24-bit WAV / AIFF" or "180g Gatefold LP"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "formatLabelEs",
      title: "Format Label (ES)",
      type: "string",
      group: "spanish",
      description: 'Ej. "EP Digital · 24-bit WAV / AIFF" o "LP Gatefold 180g"',
    }),
    defineField({
      name: "editionNote",
      title: "Edition / Distributor Note",
      type: "string",
      group: "editorial",
      description: 'e.g. "Available on Bandcamp & Beatport" or "Hand-numbered 300 copies"',
    }),
    defineField({
      name: "releaseDate",
      title: "Release Date",
      type: "date",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Artwork",
      type: "image",
      group: "editorial",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      group: "editorial",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "cobalt",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Editorial Notes (EN)",
      type: "text",
      rows: 4,
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "descriptionEs",
      title: "Editorial Notes (ES)",
      type: "text",
      rows: 4,
      group: "spanish",
    }),
    defineField({
      name: "pressingDetails",
      title: "Mastering / Pressing Specs (EN)",
      type: "string",
      group: "editorial",
    }),
    defineField({
      name: "pressingDetailsEs",
      title: "Mastering / Pressing Specs (ES)",
      type: "string",
      group: "spanish",
    }),
    defineField({
      name: "cutSpeed",
      title: "Audio Format / Cut Speed",
      type: "string",
      group: "editorial",
      options: {
        list: ["24-bit WAV", "45 RPM", "33 RPM"],
      },
      initialValue: "24-bit WAV",
    }),
    defineField({
      name: "sonicTags",
      title: "Sonic / Mood Tags",
      type: "array",
      group: "editorial",
      of: [{ type: "string" }],
      description: 'e.g. "Deep Minimal", "Analog Dub", "120 BPM"',
    }),
    defineField({
      name: "stockists",
      title: "Digital Stores / Stockists",
      type: "array",
      group: "stores",
      of: [{ type: "string" }],
      description: 'e.g. "Bandcamp", "Beatport", "Juno Download", "Discos Paradiso"',
    }),
    // --- External Store & Streaming Links ---
    defineField({
      name: "bandcampUrl",
      title: "Bandcamp URL",
      type: "url",
      group: "stores",
      description: "Direct link to purchase/download on Bandcamp",
    }),
    defineField({
      name: "beatportUrl",
      title: "Beatport URL",
      type: "url",
      group: "stores",
      description: "Direct link to purchase on Beatport",
    }),
    defineField({
      name: "junoUrl",
      title: "Juno Download / Traxsource URL (Optional)",
      type: "url",
      group: "stores",
    }),
    defineField({
      name: "spotifyUrl",
      title: "Spotify / Apple Music URL (Optional)",
      type: "url",
      group: "stores",
    }),
    defineField({
      name: "soundcloudUrl",
      title: "SoundCloud Stream URL (Optional)",
      type: "url",
      group: "stores",
    }),
    defineField({
      name: "discogsUrl",
      title: "Discogs Archive URL (Optional)",
      type: "url",
      group: "stores",
    }),
    // --- Tracklist & Audio Previews ---
    defineField({
      name: "tracklist",
      title: "Tracklist & Audio Previews",
      type: "array",
      group: "audio",
      of: [
        {
          type: "object",
          name: "track",
          fields: [
            defineField({
              name: "position",
              title: "Position",
              type: "string",
              description: "e.g. 01, 02 or A1, B1",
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
              name: "previewFile",
              title: "Upload Audio Preview (MP3 / WAV)",
              type: "file",
              options: { accept: "audio/*" },
              description: "Drag & drop an MP3/WAV snippet directly into Sanity",
            }),
            defineField({
              name: "previewUrl",
              title: "Or External Audio Preview URL",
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
      group: "editorial",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      group: "editorial",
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
      purchaseMode: "purchaseMode",
      media: "coverImage",
    },
    prepare({ title, artist, catalogNumber, purchaseMode, media }) {
      const modeTag =
        purchaseMode === "direct_vinyl"
          ? "Vinyl Direct"
          : purchaseMode === "both"
          ? "Hybrid"
          : "Digital Stores";
      return {
        title: `${catalogNumber ?? "ANM"} — ${title ?? "Untitled"}`,
        subtitle: `${artist ?? ""} · ${modeTag}`,
        media,
      };
    },
  },
});
