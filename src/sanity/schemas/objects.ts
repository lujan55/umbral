import { defineArrayMember, defineField, defineType } from "sanity";

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "href",
      type: "string",
      description: "Internal path (/lineup) or full URL.",
      validation: (r) => r.required(),
    }),
  ],
});

// ---- Bloques del page builder. Cada uno se renderiza con su componente en src/components/sections. ----

export const hero = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "title", type: "string", validation: (r) => r.required().max(40) }),
    defineField({ name: "subtitle", type: "text", rows: 2 }),
    defineField({ name: "cta", title: "Button", type: "link" }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Hero" }) },
});

export const statement = defineType({
  name: "statement",
  title: "Statement",
  type: "object",
  fields: [defineField({ name: "text", type: "text", rows: 3, validation: (r) => r.required().max(220) })],
  preview: { select: { title: "text" }, prepare: ({ title }) => ({ title, subtitle: "Statement" }) },
});

export const marquee = defineType({
  name: "marquee",
  title: "Marquee",
  type: "object",
  fields: [defineField({ name: "items", type: "array", of: [{ type: "string" }], validation: (r) => r.min(2) })],
  preview: { select: { items: "items" }, prepare: ({ items }) => ({ title: (items ?? []).join(" · "), subtitle: "Marquee" }) },
});

export const lineup = defineType({
  name: "lineup",
  title: "Lineup grid",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "intro", type: "string" }),
    defineField({ name: "featuredOnly", title: "Only featured artists", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Lineup grid" }) },
});

export const programme = defineType({
  name: "programme",
  title: "Programme",
  type: "object",
  fields: [defineField({ name: "title", type: "string", validation: (r) => r.required() }), defineField({ name: "intro", type: "string" })],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Programme (built from the artists' slots)" }) },
});

export const venue = defineType({
  name: "venue",
  title: "Venue / info",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "text", type: "text", rows: 4 }),
    defineField({
      name: "facts",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "fact",
          fields: [defineField({ name: "label", type: "string" }), defineField({ name: "value", type: "string" })],
        }),
      ],
      validation: (r) => r.max(4),
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Venue / info" }) },
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "qa",
          fields: [defineField({ name: "question", type: "string" }), defineField({ name: "answer", type: "text", rows: 3 })],
          preview: { select: { title: "question" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "FAQ" }) },
});

export const cta = defineType({
  name: "cta",
  title: "Call to action",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "text", type: "string" }),
    defineField({ name: "link", type: "link" }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Call to action" }) },
});

export const SECTION_TYPES = ["hero", "statement", "marquee", "lineup", "programme", "venue", "faq", "cta"] as const;
