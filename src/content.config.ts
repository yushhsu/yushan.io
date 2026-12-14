import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const works = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/works" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    summary: z.string(),
    cover: z.string(),
    coverAlt: z.string().default(""),
    meta: z.array(z.object({ label: z.string(), value: z.string() })),
    overview: z.array(z.object({ label: z.string(), text: z.string() })),
    carousel: z.array(z.string()).optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    next: z.string().optional(),
  }),
});

export const collections = { works };
