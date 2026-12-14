import { getCollection } from "astro:content"

export function formatLongDate(date: Date) {
  return new Intl.DateTimeFormat("es", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date)
}

export function isoDay(date: Date) {
  return date.toISOString().slice(0, 10)
}

export async function publishedServices() {
  const entries = await getCollection(
    "servicios",
    (entry) => entry.data.draft !== true && entry.data.lang === "es"
  )
  return entries.sort((a, b) => a.data.order - b.data.order)
}

export async function publishedPosts() {
  const entries = await getCollection(
    "blog",
    (entry) => entry.data.draft !== true && entry.data.lang === "es"
  )
  return entries.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  )
}

export async function publishedResources() {
  const entries = await getCollection(
    "recursos",
    (entry) => entry.data.draft !== true && entry.data.lang === "es"
  )
  return entries.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  )
}
