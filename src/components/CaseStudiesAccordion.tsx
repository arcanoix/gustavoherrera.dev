import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { FaInstagram, FaTiktok, FaXTwitter } from "react-icons/fa6"

export type SocialPlatform = "x" | "tiktok" | "instagram"

export interface ProjectSocial {
  platform: SocialPlatform
  url: string
  label: string
}

const SOCIAL_ICONS = {
  x: FaXTwitter,
  tiktok: FaTiktok,
  instagram: FaInstagram,
} as const

export interface OptimizedProjectImage {
  avifSrcset: string
  webpSrcset: string
  fallback: string
  width: number
  height: number
}

export interface ProjectShowcaseItem {
  id: string
  title: string
  role?: string
  inDevelopment: boolean
  highlight: string
  problem: string
  solution: string
  result: string
  tags: string[]
  links: { name: string; url: string }[]
  socials?: ProjectSocial[]
  image?: OptimizedProjectImage
  screenshotAlt: string
}

export interface CaseMetric {
  value: string
  label: string
}

export interface CaseStudiesLabels {
  problem: string
  result: string
  inDevelopment: string
  publishedResults: string
  viewCase: string
  closeCase: string
}

interface CaseStudiesAccordionProps {
  projects: ProjectShowcaseItem[]
  tecnofactFigures: CaseMetric[]
  labels: CaseStudiesLabels
}

export default function CaseStudiesAccordion({
  projects,
  tecnofactFigures,
  labels,
}: CaseStudiesAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([])

  function toggle(id: string) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {projects.map((project) => {
        const isOpen = openIds.includes(project.id)
        const triggerId = `case-trigger-${project.id}`
        const titleId = `case-title-${project.id}`
        const panelId = `case-panel-${project.id}`

        return (
          <article
            key={project.id}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <h3 className="m-0">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-labelledby={titleId}
                onClick={() => toggle(project.id)}
                className="flex min-h-12 w-full flex-col justify-between gap-4 p-4 text-left transition-colors hover:bg-slate-50/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-violet-500 dark:hover:bg-white/[0.03] sm:flex-row sm:items-center sm:p-6"
              >
                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="flex flex-wrap items-center gap-2.5">
                    <span
                      id={titleId}
                      className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white"
                    >
                      {project.title}
                    </span>
                    {project.role && (
                      <span className="inline-flex min-h-6 items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 text-xs font-semibold text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300">
                        {project.role}
                      </span>
                    )}
                    {project.inDevelopment && (
                      <span className="inline-flex min-h-6 items-center rounded-full border border-dashed border-violet-400/50 px-2.5 text-xs font-semibold text-violet-700 dark:text-violet-300">
                        {labels.inDevelopment}
                      </span>
                    )}
                  </span>
                  <span className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.solution}
                  </span>
                </span>

                <span className="flex shrink-0 flex-wrap items-center gap-3 self-start sm:self-center">
                  <span className="rounded-lg border border-violet-500/20 bg-violet-500/[0.06] px-2.5 py-1 font-mono text-xs font-medium text-violet-700 dark:text-violet-300">
                    {project.highlight}
                  </span>
                  <span className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-800 dark:border-white/15 dark:text-slate-200">
                    <span>{isOpen ? labels.closeCase : labels.viewCase}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className={`border-t border-slate-200/80 p-4 dark:border-white/10 sm:p-6 ${
                isOpen ? "" : "hidden"
              }`}
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  {project.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0a0812]">
                      <picture>
                        <source
                          type="image/avif"
                          srcSet={project.image.avifSrcset}
                          sizes="(min-width: 1024px) 440px, 100vw"
                        />
                        <source
                          type="image/webp"
                          srcSet={project.image.webpSrcset}
                          sizes="(min-width: 1024px) 440px, 100vw"
                        />
                        <img
                          src={project.image.fallback}
                          alt={project.screenshotAlt}
                          width={project.image.width}
                          height={project.image.height}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      </picture>
                    </div>
                  )}

                  {project.id === "tecnofact" && (
                    <div className="rounded-xl border border-violet-500/20 bg-violet-500/[0.04] p-4 sm:p-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                        {labels.publishedResults}
                      </p>
                      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                        {tecnofactFigures.map((figure) => (
                          <li key={figure.label}>
                            <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
                              {figure.value}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                              {figure.label}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                      {labels.problem}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                      {labels.result}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.result}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(project.links.length > 0 ||
                    (project.socials && project.socials.length > 0)) && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 text-sm font-medium text-slate-800 transition-colors hover:border-violet-500/60 hover:text-violet-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-400"
                        >
                          {link.name}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                      {project.socials?.map((social) => {
                        const Icon = SOCIAL_ICONS[social.platform]
                        return (
                          <a
                            key={social.url}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={social.label}
                            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:border-violet-500/60 hover:text-violet-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-400"
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
