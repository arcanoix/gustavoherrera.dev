import { links, profile } from "@/content/profile"

export function personId(site: URL) {
  return new URL("/#gustavo-herrera", site).href
}

export function businessId(site: URL) {
  return new URL("/#business", site).href
}

function script(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

function breadcrumbList(
  site: URL,
  url: string,
  items: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site).href,
    })),
  }
}

function professionalService(site: URL) {
  return {
    "@type": "ProfessionalService",
    "@id": businessId(site),
    name: profile.name,
    url: new URL("/es", site).href,
    image: new URL("/images/og-es.jpg", site).href,
    founder: { "@id": personId(site) },
    areaServed: ["Venezuela", "Latinoamérica", "Europa"],
    telephone: profile.telephone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: profile.telephone,
      url: links.whatsapp,
      availableLanguage: ["Spanish", "English"],
    },
    sameAs: profile.sameAs,
  }
}

export function serviceJsonLd(
  site: URL,
  entry: {
    data: {
      title: string
      resumen: string
      serviceType: string
      faqs: { q: string; a: string }[]
    }
  },
  path: string
) {
  const url = new URL(path, site).href
  return script({
    "@context": "https://schema.org",
    "@graph": [
      professionalService(site),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: entry.data.title,
        serviceType: entry.data.serviceType,
        description: entry.data.resumen,
        url,
        provider: { "@id": businessId(site) },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: entry.data.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      breadcrumbList(site, url, [
        { name: "Inicio", path: "/es" },
        { name: "Servicios", path: "/es/servicios" },
        { name: entry.data.title, path },
      ]),
    ],
  })
}

export function blogPostingJsonLd(
  site: URL,
  entry: {
    data: {
      title: string
      description: string
      pubDate: Date
      updatedDate: Date
      sources: { title: string; url: string }[]
    }
  },
  path: string
) {
  const url = new URL(path, site).href
  return script({
    "@context": "https://schema.org",
    "@graph": [
      professionalService(site),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: entry.data.title,
        description: entry.data.description,
        datePublished: entry.data.pubDate.toISOString(),
        dateModified: entry.data.updatedDate.toISOString(),
        inLanguage: "es",
        author: { "@id": personId(site) },
        publisher: { "@id": businessId(site) },
        image: new URL("/images/og-es.jpg", site).href,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        citation: entry.data.sources.map((source) => ({
          "@type": "CreativeWork",
          name: source.title,
          url: source.url,
        })),
      },
      breadcrumbList(site, url, [
        { name: "Inicio", path: "/es" },
        { name: "Blog", path: "/es/blog" },
        { name: entry.data.title, path },
      ]),
    ],
  })
}

export function resourceJsonLd(
  site: URL,
  entry: {
    data: {
      title: string
      description: string
      pubDate: Date
      updatedDate: Date
    }
  },
  path: string
) {
  const url = new URL(path, site).href
  return script({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        name: entry.data.title,
        description: entry.data.description,
        inLanguage: "es",
        datePublished: entry.data.pubDate.toISOString(),
        dateModified: entry.data.updatedDate.toISOString(),
        url,
        isPartOf: { "@id": new URL("/es", site).href },
        associatedMedia: {
          "@type": "MediaObject",
          name: "hoja-de-diagnostico.pdf",
          encodingFormat: "application/pdf",
          contentUrl: new URL("/recursos/hoja-de-diagnostico.pdf", site).href,
        },
      },
      breadcrumbList(site, url, [
        { name: "Inicio", path: "/es" },
        { name: entry.data.title, path },
      ]),
    ],
  })
}

export function itemListJsonLd(
  site: URL,
  path: string,
  name: string,
  items: { name: string; path: string }[]
) {
  const url = new URL(path, site).href
  return script({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#list`,
    name,
    url,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: new URL(item.path, site).href,
    })),
  })
}
