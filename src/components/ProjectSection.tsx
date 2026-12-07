import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { PROJECTS } from "@/content/projects"
import { useTranslations } from "@/i18n/utils"
import type { Lang } from "@/i18n/ui"

export interface ProjectImageSet {
  avifSrcset: string
  webpSrcset: string
  fallback: string
  width: number
  height: number
}

interface ProjectSectionProps {
  lang: Lang
  images: Record<string, ProjectImageSet>
}

type Project = (typeof PROJECTS)[Lang][number]

const ProjectPicture = ({
  image,
  alt,
}: {
  image: ProjectImageSet
  alt: string
}) => (
  <picture>
    <source
      type="image/avif"
      srcSet={image.avifSrcset}
      sizes="(min-width: 1024px) 640px, 100vw"
    />
    <source
      type="image/webp"
      srcSet={image.webpSrcset}
      sizes="(min-width: 1024px) 640px, 100vw"
    />
    <img
      src={image.fallback}
      alt={alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  </picture>
)

const ProjectActions = ({
  project,
  comingSoonLabel,
  compact = false,
}: {
  project: Project
  comingSoonLabel: string
  compact?: boolean
}) => {
  if (project.comingSoon || project.links.length === 0) {
    return (
      <span className="inline-flex min-h-11 items-center rounded-xl border border-dashed border-slate-300 px-3 text-sm font-medium text-slate-600 dark:border-white/20 dark:text-slate-300">
        {comingSoonLabel}
      </span>
    )
  }

  return (
    <>
      {project.links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className={
            compact
              ? "inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-violet-700 hover:bg-violet-500/10 dark:text-violet-300"
              : "inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 text-sm font-medium text-slate-800 transition-colors hover:border-violet-500/60 hover:text-violet-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-400"
          }
        >
          <link.icon className="h-4 w-4" aria-hidden="true" />
          <span>{link.name}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
    </>
  )
}

const ProjectSection = ({ lang, images }: ProjectSectionProps) => {
  const projects = PROJECTS[lang]
  const t = useTranslations(lang)
  const comingSoonLabel = t("projects.comingSoon")
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projects[activeIndex] ?? projects[0]
  const activeImage = activeProject ? images[activeProject.id] : undefined

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
      <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-3">
        {projects.map((project, index) => {
          const image = images[project.id]
          const isActive = index === activeIndex
          const screenshotAlt = `${t("projects.screenshot")} ${project.title}`
          return (
            <article
              key={project.id}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              className={`flex flex-col gap-3 rounded-2xl border p-4 lg:p-5 ${
                isActive
                  ? "border-slate-200 bg-white/80 text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-white lg:glass-panel"
                  : "border-slate-200/80 bg-white/60 text-slate-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-300 lg:border-transparent lg:bg-transparent lg:hover:bg-slate-100/60 dark:lg:hover:bg-white/[0.03]"
              }`}
            >
              {image && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0a0812] lg:hidden">
                  <div className="aspect-[16/10] w-full">
                    <ProjectPicture image={image} alt={screenshotAlt} />
                  </div>
                </div>
              )}
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className="flex flex-col gap-2 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-2xl">
                    {project.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-2 w-2 shrink-0 rounded-full ${
                      isActive
                        ? "bg-violet-500"
                        : "bg-slate-300 dark:bg-white/15"
                    }`}
                  />
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
              <div className="flex flex-wrap gap-2 lg:hidden">
                <ProjectActions
                  project={project}
                  comingSoonLabel={comingSoonLabel}
                  compact
                />
              </div>
            </article>
          )
        })}
      </div>

      {activeProject && activeImage && (
        <div className="hidden lg:col-span-7 lg:block">
          <div className="glass-panel sticky top-24 overflow-hidden rounded-2xl">
            <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#0a0812]">
              <ProjectPicture
                image={activeImage}
                alt={`${t("projects.screenshot")} ${activeProject.title}`}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
              <div>
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {activeProject.title}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {activeProject.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ProjectActions
                  project={activeProject}
                  comingSoonLabel={comingSoonLabel}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectSection
