import { defineField, defineType } from "sanity";

export const practiceArea = defineType({
  name: "practiceArea",
  title: "Practice area",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "order", title: "Display order", type: "number", description: "Lower numbers show first." }),
    defineField({ name: "summary", title: "One-line scope", type: "string" }),
    defineField({ name: "featured", title: "Show on homepage", type: "boolean", initialValue: false }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "body", title: "Page content", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "seo", title: "Search & sharing", type: "seo" }),
    defineField({
      name: "experience",
      title: "Representative experience",
      description: "Notable matters shown on the practice page. Keep each to one or two sentences.",
      type: "array",
      of: [
        {
          type: "object",
          name: "matter",
          fields: [
            defineField({ name: "summary", title: "What we did", type: "text", rows: 3, validation: (r) => r.required() }),
            defineField({ name: "tag", title: "Label", type: "string", description: "Short label, e.g. Capital Markets." }),
          ],
          preview: { select: { title: "summary", subtitle: "tag" } },
        },
      ],
    }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "summary" } },
});
