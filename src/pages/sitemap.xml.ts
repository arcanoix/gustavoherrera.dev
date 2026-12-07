import type { APIRoute } from "astro"
import { legalPaths } from "@/content/legal"
import { defaultLang, localePaths } from "@/i18n/ui"

export const prerender = true

interface Alternate {
  hreflang: string
  path: string
}

interface Entry {
  path: string
  alternates: Alternate[]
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

export const GET: APIRoute = ({ site }) => {
  const body = entries
    .map((entry) => {
      const loc = new URL(entry.path, site).href
      const links = entry.alternates.map((alternate) => link(site, alternate))
      return `  <url>\n    <loc>${loc}</loc>\n${links.join("\n")}\n  </url>`
    })
    .join("\n")

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  )
}
