import { defineType, defineField } from "sanity";
import { ACCENT_COLOR_OPTIONS } from "./record";

export const studioProjectSchema = defineType({
  name: "studioProject",
  title: "Studio (Sonic Direction & Auditory Identity)",
  type: "document",
  fields: [
    defineField({
      name: "code",
      title: "Archive Code",
      type: "string",
      description: "e.g. STD-01",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Project Title",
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
      name: "client",
      title: "Partner / Client",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "discipline",
      title: "Discipline",
      type: "string",
      description: 'e.g. "Auditory Identity", "Exhibition Score", "Film Sound Design"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "cobalt",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "processNotes",
      title: "Process & Methodology",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "coverImage",
      title: "Visual Study",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "audioExcerpt",
      title: "Audio Study Excerpt",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Excerpt Title", type: "string" }),
        defineField({ name: "duration", title: "Duration (MM:SS)", type: "string" }),
        defineField({ name: "durationSec", title: "Duration (sec)", type: "number" }),
        defineField({
          name: "url",
          title: "Audio URL",
          type: "url",
          validation: (Rule) =>
            Rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "client", code: "code", media: "coverImage" },
    prepare({ title, subtitle, code, media }) {
      return { title: `${code ?? "STD"} — ${title ?? ""}`, subtitle, media };
    },
  },
});
