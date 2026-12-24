import { defineType, defineField } from "sanity";
import { ACCENT_COLOR_OPTIONS } from "./record";

export const spaceSchema = defineType({
  name: "space",
  title: "Spaces (Spatial Curation & Installations)",
  type: "document",
  groups: [
    { name: "editorial", title: "Content (EN)", default: true },
    { name: "spanish", title: "Spanish (ES)" },
    { name: "specs", title: "Technical Sheet & Audio" },
  ],
  fields: [
    defineField({
      name: "code",
      title: "Archive Code",
      type: "string",
      group: "editorial",
      description: "e.g. SPC-01",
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
      name: "venue",
      title: "Venue / Institution",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "City & Country",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year / Duration",
      type: "string",
      group: "editorial",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "typology",
      title: "Typology",
      type: "string",
      group: "editorial",
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      group: "editorial",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "magenta",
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
      name: "curatorialNotes",
      title: "Curatorial & Acoustic Notes (EN)",
      type: "text",
      rows: 4,
      group: "editorial",
    }),
    defineField({
      name: "curatorialNotesEs",
      title: "Curatorial & Acoustic Notes (ES)",
      type: "text",
      rows: 4,
      group: "spanish",
    }),
    defineField({
      name: "coverImage",
      title: "Primary Editorial Photograph (16:10)",
      type: "image",
      group: "editorial",
      options: { hotspot: true },
    }),
    defineField({
      name: "specs",
      title: "Technical Sheet",
      type: "object",
      group: "specs",
      fields: [
        defineField({ name: "acousticSystem", title: "Acoustic System", type: "string" }),
        defineField({ name: "channels", title: "Channel Array", type: "string" }),
        defineField({ name: "programCycle", title: "Program Cycle", type: "string" }),
        defineField({ name: "surfaceArea", title: "Space / Envelope", type: "string" }),
      ],
    }),
    defineField({
      name: "moodAudio",
      title: "Hear the Room — Mood Audio Preview",
      type: "object",
      group: "specs",
      fields: [
        defineField({ name: "title", title: "Mood Track Title", type: "string" }),
        defineField({ name: "duration", title: "Duration (MM:SS)", type: "string" }),
        defineField({ name: "durationSec", title: "Duration (seconds)", type: "number" }),
        defineField({
          name: "audioFile",
          title: "Upload Audio (MP3 / WAV)",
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
    select: { title: "title", subtitle: "location", code: "code", media: "coverImage" },
    prepare({ title, subtitle, code, media }) {
      return { title: `${code ?? "SPC"} — ${title ?? ""}`, subtitle, media };
    },
  },
});
