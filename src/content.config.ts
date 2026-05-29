import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notes = defineCollection({
  // Load Markdown and MDX files in the `src/content/notes/` directory.
  loader: glob({ base: "./src/content/notes", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z
      .discriminatedUnion("type", [
        z.object({
          type: z.literal("post"),
          description: z.string(),
          heroImage: z.optional(image()),
          topic: z.string().optional(),
        }),
        z.object({
          type: z.literal("note"),
          topic: z.string(),
          color: z
            .enum([
              "red",
              "orange",
              "yellow",
              "green",
              "blue",
              "indigo",
              "violet",
            ])
            .default("blue"),
        }),
        z.object({
          type: z.literal("sticker"),
          url: z.string(),
          icon: z.string(),
          topic: z.string(),
          side: z.enum(["left", "right"]).default("right"),
          color: z
            .enum([
              "red",
              "orange",
              "yellow",
              "green",
              "blue",
              "indigo",
              "violet",
            ])
            .default("blue"),
        }),
      ])
      .and(
        z.object({
          title: z.string(),
          pubDate: z.coerce.date(),
          updatedDate: z.coerce.date().optional(),
          tilt: z.number().default(0),
        }),
      ),
});

export const collections = { notes };
