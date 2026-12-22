import { defineType, defineField } from "sanity";
import { ACCENT_COLOR_OPTIONS } from "./record";

export const spaceSchema = defineType({
  name: "space",
  title: "Spaces (Spatial Curation & Installations)",
  type: "document",
  fields: [
    defineField({
      name: "code",
      title: "Archive Code",
      type: "string",
      description: "e.g. SPC-01",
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
      name: "venue",
      title: "Venue / Institution",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "City & Country",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year / Duration",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "typology",
      title: "Typology",
      type: "string",
      description: 'e.g. "Spatial Sound Installation", "Hospitality Soundscape"',
    }),
    defineField({
      name: "accentColor",
      title: "1px Chromatic Accent",
      type: "string",
      options: { list: ACCENT_COLOR_OPTIONS },
      initialValue: "magenta",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "curatorialNotes",
      title: "Curatorial & Acoustic Notes",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "coverImage",
      title: "Primary Editorial Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "specs",
      title: "Technical Sheet",
      type: "object",
      fields: [
        defineField({ name: "acousticSystem", title: "Acoustic System", type: "string" }),
        defineField({ name: "channels", title: "Channel Array", type: "string" }),
        defineField({ name: "programCycle", title: "Program Cycle", type: "string" }),
        defineField({ name: "surfaceArea", title: "Surface / Volume", type: "string" }),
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
    select: { title: "title", subtitle: "location", code: "code", media: "coverImage" },
    prepare({ title, subtitle, code, media }) {
      return { title: `${code ?? "SPC"} — ${title ?? ""}`, subtitle, media };
    },
  },
});
