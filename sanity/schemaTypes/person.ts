import { defineField, defineType } from "sanity";

export const person = defineType({
  name: "person",
  title: "Person",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({
      name: "role",
      type: "string",
      options: { list: ["Senior Partner", "Partner", "Senior Associate", "Associate", "Counsel", "Business Services"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "order", title: "Display order", type: "number" }),
    defineField({ name: "practiceAreas", type: "array", of: [{ type: "reference", to: [{ type: "practiceArea" }] }] }),
    defineField({ name: "barAdmission", title: "Called to the Bar (year)", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "portrait", type: "image", options: { hotspot: true } }),
    defineField({ name: "shortBio", title: "Short bio", type: "text", rows: 3 }),
    defineField({ name: "bio", title: "Full bio", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "education", type: "array", of: [{ type: "string" }], description: "One qualification per line, e.g. LL.B (Hons), University of Lagos" }),
    defineField({ name: "bars", title: "Bars", type: "array", of: [{ type: "string" }], description: "e.g. Barrister and Solicitor of the Supreme Court of Nigeria" }),
    defineField({ name: "memberships", type: "array", of: [{ type: "string" }], description: "e.g. Member, Nigerian Bar Association" }),
    defineField({ name: "featured", title: "Show on homepage", type: "boolean", initialValue: false }),
    defineField({ name: "seo", title: "Search & sharing", type: "seo" }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "portrait" } },
});
