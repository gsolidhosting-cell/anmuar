import { defineType, defineField } from "sanity";
import { ACCENT_COLOR_OPTIONS } from "./record";

export const careGuideSchema = defineType({
  name: "careGuide",
  title: "Care (Vinyl Conservation, Conscious Listening & ANMUAR Care)",
  type: "document",
  groups: [
    { name: "editorial", title: "Content (EN)", default: true },
    { name: "spanish", title: "Spanish (ES)" },
  ],
  fields: [
    defineField({
      name: "code",
      title: "Guide Code",
      type: "string",
      group: "editorial",
      description: "e.g. CRE-01",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "editorial",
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
      title: "Category Label (EN)",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categoryLabelEs",
      title: "Category Label (ES)",
      type: "string",
      group: "spanish",
    }),
    defineField({
      name: "title",
      title: "Guide Title (EN)",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "titleEs",
      title: "Guide Title (ES)",
      type: "string",
      group: "spanish",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "editorial",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readingTime",
      title: "Reading Time",
      type: "string",
      group: "editorial",
      description: 'e.g. "04 MIN"',
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      group: "editorial",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "emerald",
    }),
    defineField({
      name: "summary",
      title: "Summary (EN)",
      type: "text",
      rows: 3,
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summaryEs",
      title: "Summary (ES)",
      type: "text",
      rows: 3,
      group: "spanish",
    }),
    defineField({
      name: "principles",
      title: "Core Principles (EN)",
      type: "array",
      group: "editorial",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "principlesEs",
      title: "Core Principles (ES)",
      type: "array",
      group: "spanish",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "protocol",
      title: "Practical Protocol Steps (EN)",
      type: "array",
      group: "editorial",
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
      name: "protocolEs",
      title: "Practical Protocol Steps (ES)",
      type: "array",
      group: "spanish",
      of: [
        {
          type: "object",
          name: "protocolStepEs",
          fields: [
            defineField({ name: "step", title: "Paso", type: "string" }),
            defineField({ name: "detail", title: "Detalle", type: "text", rows: 2 }),
          ],
        },
      ],
    }),
    defineField({
      name: "footnote",
      title: "Archival Footnote (EN)",
      type: "string",
      group: "editorial",
    }),
    defineField({
      name: "footnoteEs",
      title: "Archival Footnote (ES)",
      type: "string",
      group: "spanish",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      group: "editorial",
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
