export const diagnosisLabel = "Pide tu diagnóstico gratis"

/** Mensajes del copy aprobado. Sin UTM y sin identificadores. */
export const diagnosisHref = {
  generic:
    "https://wa.me/584121367894?text=Hola%2C%20quiero%20un%20diagn%C3%B3stico%20gratis",
  sheet:
    "https://wa.me/584121367894?text=Hola%2C%20ya%20llen%C3%A9%20la%20hoja%20de%20diagn%C3%B3stico%20y%20quiero%20un%20diagn%C3%B3stico%20gratis",
} as const

export type DiagnosisPlacement = "hero" | "nav" | "hoja_diagnostico" | "blog"
