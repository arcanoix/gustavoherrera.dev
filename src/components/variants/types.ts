import type { Lang } from "@/i18n/ui"

export interface OptimizedProjectImage {
  avifSrcset: string
  webpSrcset: string
  fallback: string
  width: number
  height: number
}

export interface ProjectItem {
  id: string
  title: string
  inDevelopment: boolean
  problem: string
  solution: string
  result: string
  tags: string[]
  links: { name: string; url: string }[]
  image?: OptimizedProjectImage
  screenshotAlt: string
  highlight: string
}

export interface CaseMetric {
  value: string
  label: string
}

export interface CaseStudiesLabels {
  problem: string
  solution: string
  result: string
  inDevelopment: string
  publishedResults: string
  openCase: string
  closeCase: string
}

export interface CaseStudiesVariantProps {
  lang: Lang
  projects: ProjectItem[]
  tecnofactFigures: CaseMetric[]
  labels: CaseStudiesLabels
}
