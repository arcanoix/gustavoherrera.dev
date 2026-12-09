import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { CaseMedia } from "./CaseMedia"
import type { CaseStudiesVariantProps } from "./types"

export function CaseStudiesIndex({
  projects,
  tecnofactFigures,
  labels,
}: CaseStudiesVariantProps) {
  const [activeId, setActiveId] = useState<string | null>(null)

  function toggle(id: string) {
    setActiveId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="divide-y divide-slate-200/80 border-y border-slate-200/80 dark:divide-white/10 dark:border-white/10">
      {projects.map((project, index) => {
        const isOpen = activeId === project.id
        const triggerId = `case-index-trigger-${project.id}`
        const panelId = `case-index-panel-${project.id}`
        const rowNumber = String(index + 1).padStart(2, "0")

        return (
          <article key={project.id}>
            <h3 className="m-0">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(project.id)}
                className="grid min-h-14 w-full grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-2 py-5 text-left transition-colors hover:bg-slate-100/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:hover:bg-white/[0.02] sm:items-center sm:gap-x-6 sm:px-2"
              >
                <span className="pt-1 font-mono text-xs font-semibold tabular-nums text-violet-700 dark:text-violet-300 sm:pt-0">
                  {rowNumber}
                </span>

                <span className="grid min-w-0 grid-cols-1 gap-1.5 lg:grid-cols-12 lg:items-baseline lg:gap-6">
                  <span className="flex flex-wrap items-center gap-2.5 lg:col-span-4">
                    <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                      {project.title}
                    </span>
                    {project.inDevelopment && (
                      <span className="inline-flex min-h-6 items-center rounded-full border border-dashed border-violet-400/50 px-2.5 text-xs font-semibold text-violet-700 dark:text-violet-300">
                        {labels.inDevelopment}
                      </span>
                    )}
                  </span>

                  <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 lg:col-span-8">
                    {project.solution}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-600 dark:text-slate-300"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-150 ${
                      isOpen
                        ? "rotate-180 text-violet-700 dark:text-violet-300"
                        : ""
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
                className="pb-6 pt-1 sm:pl-10 sm:pr-2"
              >
                <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03] md:grid-cols-12 md:items-start sm:p-5">
                  <div className="flex min-w-0 flex-col gap-4 md:col-span-7">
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

                  <div className="md:col-span-5">
                    <CaseMedia
                      project={project}
                      tecnofactFigures={tecnofactFigures}
                      publishedResultsLabel={labels.publishedResults}
                      sizes="(min-width: 768px) 400px, 100vw"
                      imageWrapperClassName="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0a0812]"
                      metricsWrapperClassName="rounded-xl border border-violet-500/20 bg-violet-500/[0.04] p-4"
                      metricsListClassName="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-1"
                    />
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
