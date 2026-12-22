import { defineArrayMember, defineField, defineType } from "sanity";
import { SECTION_TYPES } from "./objects";

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      description: "“home” is the front page.",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", type: "text", rows: 2, description: "Used for SEO and for the agent (Markdown) version." }),
    defineField({
      name: "sections",
      type: "array",
      of: SECTION_TYPES.map((type) => defineArrayMember({ type })),
    }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare: ({ title, slug }) => ({ title, subtitle: `/${slug === "home" ? "" : slug}` }),
  },
});

export const artist = defineType({
  name: "artist",
  title: "Artist",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({
      name: "discipline",
      type: "string",
      options: {
        list: [
          { title: "Live music", value: "music" },
          { title: "Light work", value: "light" },
          { title: "Installation", value: "installation" },
          { title: "Performance", value: "performance" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "origin", type: "string" }),
    defineField({
      name: "color",
      type: "string",
      description: "Hex color for the artist's generative artwork, e.g. #ff6a1a.",
      validation: (r) => r.required().regex(/^#[0-9a-fA-F]{6}$/, { name: "hex color" }),
    }),
    defineField({ name: "bio", type: "array", of: [{ type: "text", rows: 3 }] }),
    defineField({ name: "day", type: "number", options: { list: [1, 2, 3] }, validation: (r) => r.required() }),
    defineField({ name: "stage", type: "string", options: { list: ["Boiler Hall", "Cane Warehouse", "Chimney Yard"] } }),
    defineField({ name: "start", type: "string", validation: (r) => r.regex(/^\d{2}:\d{2}$/, { name: "HH:MM" }) }),
    defineField({ name: "end", type: "string", validation: (r) => r.regex(/^\d{2}:\d{2}$/, { name: "HH:MM" }) }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
  ],
  orderings: [
    {
      title: "Night, then start time",
      name: "programme",
      by: [
        { field: "day", direction: "asc" },
        { field: "start", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "name", day: "day", stage: "stage" },
    prepare: ({ title, day, stage }) => ({ title, subtitle: `Night ${day} · ${stage ?? ""}` }),
  },
});

export const settings = defineType({
  name: "settings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "dates", type: "string" }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "nav", type: "array", of: [{ type: "link" }] }),
    defineField({ name: "tickets", type: "link" }),
    defineField({
      name: "days",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "festivalDay",
          fields: [
            defineField({ name: "day", type: "number" }),
            defineField({ name: "label", type: "string" }),
            defineField({ name: "date", type: "string" }),
          ],
        }),
      ],
    }),
  ],
});
