import { defineType, defineField } from "sanity";
import { ACCENT_COLOR_OPTIONS } from "./record";

export const careGuideSchema = defineType({
  name: "careGuide",
  title: "Care (Vinyl Conservation, Conscious Listening & ANMUAR Care)",
  type: "document",
  fields: [
    defineField({
      name: "code",
      title: "Guide Code",
      type: "string",
      description: "e.g. CRE-01",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Vinyl Care", value: "vinyl-care" },
          { title: "Archival Conservation", value: "conservation" },
          { title: "Conscious Listening", value: "conscious-listening" },
          { title: "ANMUAR Care (Animal Welfare)", value: "anmuar-care" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categoryLabel",
      title: "Category Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Guide Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readingTime",
      title: "Reading Time",
      type: "string",
      description: 'e.g. "04 MIN"',
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "emerald",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "principles",
      title: "Core Principles",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "protocol",
      title: "Practical Protocol Steps",
      type: "array",
      of: [
        {
          type: "object",
          name: "protocolStep",
          fields: [
            defineField({ name: "step", title: "Step", type: "string" }),
            defineField({ name: "detail", title: "Detail", type: "text", rows: 2 }),
          ],
        },
      ],
    }),
    defineField({
      name: "footnote",
      title: "Archival Footnote",
      type: "string",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "categoryLabel", code: "code" },
    prepare({ title, subtitle, code }) {
      return { title: `${code ?? "CRE"} — ${title ?? ""}`, subtitle };
    },
  },
});
