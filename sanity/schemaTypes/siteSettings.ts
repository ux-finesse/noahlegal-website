import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "address", type: "text", rows: 3 }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "hours", type: "string" }),
    defineField({
      name: "mapEmbedUrl",
      title: "Google Maps embed link",
      description: "In Google Maps: Share → Embed a map → copy only the link inside src=\"…\".",
      type: "url",
    }),
    defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({ name: "x", title: "X URL", type: "url" }),
    defineField({ name: "foundedYear", type: "string" }),
    defineField({ name: "lawyerCount", type: "string" }),
    defineField({ name: "officeCount", type: "string" }),
    defineField({ name: "firmIntro", title: "Firm intro (homepage)", type: "text", rows: 4 }),
    defineField({ name: "managingPartnerQuote", title: "Senior partner quote", type: "text", rows: 3 }),
    defineField({
      name: "firmImage",
      title: "The Firm page image",
      description: "Wide photo of the office or team, shown at the top of The Firm page.",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "careersImage",
      title: "Careers page image",
      description: "Wide photo of the team, shown at the top of the Careers page.",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
