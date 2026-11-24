import { defineArrayMember, defineField, defineType } from "sanity";

import { copyGroups, copySpec, defaultCopy } from "../../lib/copy";

const ITALIC_HELP = "Wrap words in *asterisks* to show them in italic.";

/** "Page text": every fixed heading, intro, label and list on the site. Built from lib/copy.ts. */
export const pageCopy = defineType({
  name: "pageCopy",
  title: "Page text",
  type: "document",
  groups: copyGroups.map((g, i) => ({ ...g, default: i === 0 })),
  fields: Object.entries(copySpec).map(([name, spec]: [string, { kind: string; group: string; title: string; help?: string }]) => {
    const fallback = defaultCopy[name as keyof typeof defaultCopy];
    const description = [spec.help, spec.kind === "string" || spec.kind === "text" ? ITALIC_HELP : undefined, typeof fallback === "string" ? `Default: ${fallback}` : undefined]
      .filter(Boolean)
      .join(" ");
    if (spec.kind === "list") {
      return defineField({ name, title: spec.title, group: spec.group, type: "array", of: [defineArrayMember({ type: "string" })], description: "Leave empty to use the defaults." });
    }
    if (spec.kind === "pairs") {
      return defineField({
        name,
        title: spec.title,
        group: spec.group,
        type: "array",
        description: "Leave empty to use the defaults.",
        of: [
          defineArrayMember({
            type: "object",
            name: "item",
            fields: [
              defineField({ name: "title", type: "string", validation: (r) => r.required() }),
              defineField({ name: "text", type: "text", rows: 2 }),
            ],
          }),
        ],
      });
    }
    return defineField({ name, title: spec.title, group: spec.group, type: spec.kind === "text" ? "text" : "string", rows: spec.kind === "text" ? 3 : undefined, description } as never);
  }),
  preview: { prepare: () => ({ title: "Page text" }) },
});
