import { defineField, defineType } from "sanity";

/** Optional search and sharing overrides. Leave empty to use the page's own title, summary and image. */
export const seo = defineType({
  name: "seo",
  title: "Search & sharing",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Search title",
      type: "string",
      description: "Shown in Google results and link previews. Aim for under 60 characters.",
      validation: (r) => r.max(70).warning("Google usually cuts titles longer than about 60 characters."),
    }),
    defineField({
      name: "description",
      title: "Search description",
      type: "text",
      rows: 3,
      description: "One or two sentences shown under the title in Google. Aim for 120–160 characters.",
      validation: (r) => r.max(170).warning("Google usually cuts descriptions longer than about 160 characters."),
    }),
    defineField({ name: "image", title: "Share image", type: "image", description: "Shown when the link is shared on WhatsApp, LinkedIn or X. Best at 1200 × 630." }),
  ],
});
