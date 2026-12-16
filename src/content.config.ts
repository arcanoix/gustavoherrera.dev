import { defineCollection, z } from "astro:content"
import { glob } from "astro/loaders"

const lang = z.enum(["es", "en"])

const article = z.object({
  title: z.string(),
  metaTitle: z.string().optional(),
  description: z.string(),
  lang,
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date(),
  tags: z.array(z.string()),
  enBreve: z.string(),
  sources: z.array(
    z.object({
      title: z.string(),
      url: z.string(),
    })
  ),
  draft: z.boolean().default(false),
})

const servicios = defineCollection({
  loader: glob({
    pattern: "es/*.{md,mdx}",
    base: "./src/content/servicios",
    generateId: ({ entry }) =>
      entry.replace(/^es\//, "").replace(/\.(md|mdx)$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    description: z.string(),
    lang,
    order: z.number(),
    resumen: z.string(),
    serviceType: z.string(),
    incluye: z.array(z.string()),
    noIncluye: z.array(z.string()),
    faqs: z.array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    ),
    updatedDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
})

const blog = defineCollection({
  loader: glob({
    pattern: "es/*.{md,mdx}",
    base: "./src/content/blog",
    generateId: ({ entry }) =>
      entry.replace(/^es\//, "").replace(/\.(md|mdx)$/, ""),
  }),
  schema: article,
})

const recursos = defineCollection({
  loader: glob({
    pattern: "es/*.{md,mdx}",
    base: "./src/content/recursos",
    generateId: ({ entry }) =>
      entry.replace(/^es\//, "").replace(/\.(md|mdx)$/, ""),
  }),
  schema: article,
})

export const collections = { servicios, blog, recursos }
