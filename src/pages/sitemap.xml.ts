import type { APIRoute } from "astro"
import { legalPaths } from "@/content/legal"
import {
  isoDay,
  publishedPosts,
  publishedResources,
  publishedServices,
} from "@/lib/consulting"
import { defaultLang, localePaths } from "@/i18n/ui"

export const prerender = true

interface Alternate {
  hreflang: string
  path: string
}

interface Entry {
  path: string
  alternates?: Alternate[]
  lastmod?: string
}

const homeAlternates: Alternate[] = [
  { hreflang: "en", path: localePaths.en },
  { hreflang: "es", path: localePaths.es },
  { hreflang: "x-default", path: localePaths[defaultLang] },
]

const entries: Entry[] = [
  { path: localePaths.en, alternates: homeAlternates },
  { path: localePaths.es, alternates: homeAlternates },
  {
    path: legalPaths.privacy.es,
    alternates: [
      { hreflang: "es", path: legalPaths.privacy.es },
      { hreflang: "en", path: legalPaths.privacy.en },
      { hreflang: "x-default", path: legalPaths.privacy.en },
    ],
  },
  {
    path: legalPaths.privacy.en,
    alternates: [
      { hreflang: "es", path: legalPaths.privacy.es },
      { hreflang: "en", path: legalPaths.privacy.en },
      { hreflang: "x-default", path: legalPaths.privacy.en },
    ],
  },
  {
    path: legalPaths.terms.es,
    alternates: [
      { hreflang: "es", path: legalPaths.terms.es },
      { hreflang: "en", path: legalPaths.terms.en },
      { hreflang: "x-default", path: legalPaths.terms.en },
    ],
  },
  {
    path: legalPaths.terms.en,
    alternates: [
      { hreflang: "es", path: legalPaths.terms.es },
      { hreflang: "en", path: legalPaths.terms.en },
      { hreflang: "x-default", path: legalPaths.terms.en },
    ],
  },
]

function link(site: URL | undefined, alternate: Alternate) {
  const href = new URL(alternate.path, site).href
  return `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${href}"/>`
}

function latest(dates: Date[]) {
  return dates.reduce((max, date) => (date > max ? date : max))
}

export const GET: APIRoute = async ({ site }) => {
  const services = await publishedServices()
  const posts = await publishedPosts()
  const resources = await publishedResources()
  const published: Entry[] = []
  if (services.length) {
    published.push({
      path: "/es/servicios",
      lastmod: isoDay(latest(services.map((entry) => entry.data.updatedDate))),
    })
    for (const entry of services) {
      published.push({
        path: `/es/servicios/${entry.id}`,
        lastmod: isoDay(entry.data.updatedDate),
      })
    }
  }
  if (posts.length) {
    published.push({
      path: "/es/blog",
      lastmod: isoDay(latest(posts.map((entry) => entry.data.updatedDate))),
    })
    for (const entry of posts) {
      published.push({
        path: `/es/blog/${entry.id}`,
        lastmod: isoDay(entry.data.updatedDate),
      })
    }
  }
  for (const entry of resources) {
    published.push({
      path: `/es/recursos/${entry.id}`,
      lastmod: isoDay(entry.data.updatedDate),
    })
  }

  const body = [...entries, ...published]
    .map((entry) => {
      const loc = new URL(entry.path, site).href
      const lines = [`    <loc>${loc}</loc>`]
      if (entry.lastmod) lines.push(`    <lastmod>${entry.lastmod}</lastmod>`)
      for (const alternate of entry.alternates ?? [])
        lines.push(link(site, alternate))
      return `  <url>\n${lines.join("\n")}\n  </url>`
    })
    .join("\n")

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  )
}
