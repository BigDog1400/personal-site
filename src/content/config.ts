import { defineCollection, z } from "astro:content";

const blogCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    updated: z.string().optional(),
    author: z.string(),
    id: z.string(),
    tags: z.string(),
    lang: z.enum(["en", "es"]),
  }),
});

export const collections = {
  blog: blogCollection,
};
