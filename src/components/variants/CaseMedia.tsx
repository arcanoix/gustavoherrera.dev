import type { CaseMetric, ProjectItem } from "./types"

interface CaseMediaProps {
  project: ProjectItem
  tecnofactFigures: CaseMetric[]
  publishedResultsLabel: string
  sizes: string
  imageWrapperClassName: string
  metricsWrapperClassName: string
  metricsListClassName: string
}

export function CaseMedia({
  project,
  tecnofactFigures,
  publishedResultsLabel,
  sizes,
  imageWrapperClassName,
  metricsWrapperClassName,
  metricsListClassName,
}: CaseMediaProps) {
  return (
    <>
      {project.image && (
        <div className={imageWrapperClassName}>
          <picture>
            <source
              type="image/avif"
              srcSet={project.image.avifSrcset}
              sizes={sizes}
            />
            <source
              type="image/webp"
              srcSet={project.image.webpSrcset}
              sizes={sizes}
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
        <div className={metricsWrapperClassName}>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
            {publishedResultsLabel}
          </p>
          <ul className={metricsListClassName}>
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
    </>
  )
}
