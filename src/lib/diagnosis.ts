import type { Lang } from "@/i18n/ui"

/** Mensajes del copy aprobado. Sin UTM y sin identificadores. */
export const diagnosisHref = {
  generic:
    "https://wa.me/584121367894?text=Hola%2C%20quiero%20un%20diagn%C3%B3stico%20gratis",
  sheet:
    "https://wa.me/584121367894?text=Hola%2C%20ya%20llen%C3%A9%20la%20hoja%20de%20diagn%C3%B3stico%20y%20quiero%20un%20diagn%C3%B3stico%20gratis",
} as const

export const diagnosisHrefEn = {
  generic:
    "https://wa.me/584121367894?text=Hello%2C%20I%20want%20a%20free%20diagnosis",
  sheet:
    "https://wa.me/584121367894?text=Hello%2C%20I%20filled%20in%20the%20diagnosis%20sheet%20and%20want%20a%20free%20diagnosis",
} as const

export const diagnosisLabel = "Pide tu diagnóstico gratis"

export function diagnosisCopy(lang: Lang) {
  if (lang === "en") {
    return {
      label: "Request a free diagnosis",
      shortLabel: "Diagnosis",
      href: diagnosisHrefEn,
      newTab: " (opens in a new tab)",
    }
  }
  return {
    label: diagnosisLabel,
    shortLabel: "Diagnóstico",
    href: diagnosisHref,
    newTab: " (se abre en una pestaña nueva)",
  }
}

export type DiagnosisPlacement = "hero" | "nav" | "hoja_diagnostico" | "blog"
