import { defineType, defineField } from "sanity";

export const eventDateSchema = defineType({
  name: "eventDate",
  title: "Upcoming Sessions & Showcases (Dates)",
  type: "document",
  fields: [
    defineField({
      name: "date",
      title: "Event Date (YYYY.MM.DD)",
      type: "string",
      description: 'Archival date format, e.g. "2027.01.16"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Session / Showcase Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "venue",
      title: "Venue",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "kind",
      title: "Event Type",
      type: "string",
      options: {
        list: [
          { title: "Listening Session", value: "listening" },
          { title: "Residency", value: "residency" },
          { title: "Label Showcase", value: "showcase" },
        ],
      },
      initialValue: "showcase",
    }),
    defineField({
      name: "ticketUrl",
      title: "Resident Advisor / Tickets / Info URL",
      type: "url",
      validation: (Rule) => Rule.required(),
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
    select: { title: "title", date: "date", city: "city", venue: "venue" },
    prepare({ title, date, city, venue }) {
      return {
        title: `${date ?? ""} — ${title ?? ""}`,
        subtitle: `${venue ?? ""} · ${city ?? ""}`,
      };
    },
  },
});
