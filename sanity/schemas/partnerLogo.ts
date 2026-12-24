import { defineType, defineField } from "sanity";

export const partnerLogoSchema = defineType({
  name: "partnerLogo",
  title: "Selected Collaborations (Partner Logos)",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Venue / Partner Name",
      type: "string",
      description: 'e.g. "Nubel, Museo Reina Sofía"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "logoImage",
      title: "Partner Logo (Monochrome White Transparent PNG / SVG)",
      type: "image",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "Official Website URL",
      type: "url",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sizePreset",
      title: "Optical Height Calibration",
      type: "string",
      options: {
        list: [
          { title: "Wide Wordmark (Compact — e.g. Nubel, Picalagartos)", value: "compact" },
          { title: "Balanced (Standard — e.g. GLH, Aarde, Harrison)", value: "standard" },
          { title: "Stacked / Crest (Tall — e.g. Azotea, Hard Rock, Lovo)", value: "tall" },
        ],
      },
      initialValue: "standard",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "href", media: "logoImage" },
  },
});
