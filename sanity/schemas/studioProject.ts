import { defineType, defineField } from "sanity";
import { ACCENT_COLOR_OPTIONS } from "./record";

export const studioProjectSchema = defineType({
  name: "studioProject",
  title: "Studio (Sonic Direction & Auditory Identity)",
  type: "document",
  groups: [
    { name: "editorial", title: "Content (EN)", default: true },
    { name: "spanish", title: "Spanish (ES)" },
    { name: "audio", title: "Audio Study" },
  ],
  fields: [
    defineField({
      name: "code",
      title: "Archive Code",
      type: "string",
      group: "editorial",
      description: "e.g. STD-01",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Project Title (EN)",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "titleEs",
      title: "Project Title (ES)",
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
      name: "client",
      title: "Partner / Client",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "discipline",
      title: "Discipline (EN)",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "disciplineEs",
      title: "Discipline (ES)",
      type: "string",
      group: "spanish",
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      group: "editorial",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "cobalt",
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
      name: "processNotes",
      title: "Process & Methodology (EN)",
      type: "text",
      rows: 4,
      group: "editorial",
    }),
    defineField({
      name: "deliverables",
      title: "Deliverables (EN)",
      type: "array",
      group: "editorial",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "deliverablesEs",
      title: "Deliverables (ES)",
      type: "array",
      group: "spanish",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "coverImage",
      title: "Visual Study (16:10)",
      type: "image",
      group: "editorial",
      options: { hotspot: true },
    }),
    defineField({
      name: "audioExcerpt",
      title: "Audio Study Excerpt",
      type: "object",
      group: "audio",
      fields: [
        defineField({ name: "title", title: "Excerpt Title", type: "string" }),
        defineField({ name: "duration", title: "Duration (MM:SS)", type: "string" }),
        defineField({ name: "durationSec", title: "Duration (sec)", type: "number" }),
        defineField({
          name: "audioFile",
          title: "Upload Audio Excerpt (MP3 / WAV)",
          type: "file",
          options: { accept: "audio/*" },
        }),
        defineField({
          name: "url",
          title: "Or External Audio URL",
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
      group: "editorial",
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
