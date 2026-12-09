import { useState } from "react"
import { Plus } from "lucide-react"
import { CaseMedia } from "./CaseMedia"
import type { CaseStudiesVariantProps } from "./types"

export function CaseStudiesStacked({
  projects,
  tecnofactFigures,
  labels,
}: CaseStudiesVariantProps) {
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
        const triggerId = `case-stacked-trigger-${project.id}`
        const panelId = `case-stacked-panel-${project.id}`

        return (
          <article
            key={project.id}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 transition-colors dark:border-white/10 dark:bg-white/[0.04]"
          >
            <h3 className="m-0">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(project.id)}
                className="flex min-h-12 w-full items-start justify-between gap-4 p-4 text-left transition-colors hover:bg-slate-50/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-violet-500 dark:hover:bg-white/[0.03] sm:p-6"
              >
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="flex flex-wrap items-center gap-3">
                    <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                      {project.title}
                    </span>
                    {project.inDevelopment && (
                      <span className="inline-flex min-h-7 items-center rounded-full border border-dashed border-violet-400/50 px-3 text-xs font-semibold text-violet-700 dark:text-violet-300">
                        {labels.inDevelopment}
                      </span>
                    )}
                  </span>
                  <span className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {project.solution}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-violet-700 transition-transform duration-150 dark:border-white/15 dark:text-violet-300"
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-150 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="border-t border-slate-200/80 dark:border-white/10"
              >
                <CaseMedia
                  project={project}
                  tecnofactFigures={tecnofactFigures}
                  publishedResultsLabel={labels.publishedResults}
                  sizes="(min-width: 1152px) 1104px, 100vw"
                  imageWrapperClassName="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0a0812]"
                  metricsWrapperClassName="border-b border-violet-500/15 bg-violet-500/[0.04] px-4 py-5 sm:px-6"
                  metricsListClassName="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3"
                />

                <div className="flex flex-col gap-5 p-4 sm:p-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                        {labels.problem}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                        {labels.result}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.result}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.links.length > 0 && (
                      <div className="flex flex-wrap gap-2">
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
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
