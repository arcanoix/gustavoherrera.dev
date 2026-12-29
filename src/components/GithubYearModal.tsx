import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { links } from "@/content/profile"
import type { Lang } from "@/i18n/ui"

const STORAGE_KEY = "gh-2026-modal-dismissed"

interface GithubYearModalProps {
  lang: Lang
}

const COPY: Record<
  Lang,
  {
    badge: string
    title: string
    image: string
    alt: string
    closeLabel: string
    cta: string
    dismiss: string
  }
> = {
  es: {
    badge: "Resumen GitHub 2026",
    title: "Así va nuestro 2026 en código",
    image: "/images/github-2026-es.webp",
    alt: "Resumen de actividad en GitHub 2026 de @arcanoix: 4.720 contribuciones, 274 días activos, 66 repositorios creados, 45 Pull Requests y 958 contribuciones en marzo, mes pico. Lenguajes principales: PHP, TypeScript, Astro, C# y Python.",
    closeLabel: "Cerrar resumen de GitHub 2026",
    cta: "Ver en GitHub",
    dismiss: "Cerrar",
  },
  en: {
    badge: "2026 GitHub Recap",
    title: "Our 2026 in code so far",
    image: "/images/github-2026-en.webp",
    alt: "2026 GitHub activity recap for @arcanoix: 4,720 contributions, 274 active days, 66 repositories created, 45 Pull Requests, and 958 contributions in peak month March. Top languages: PHP, TypeScript, Astro, C#, and Python.",
    closeLabel: "Close 2026 GitHub recap",
    cta: "View on GitHub",
    dismiss: "Close",
  },
}

const GithubYearModal = ({ lang }: GithubYearModalProps) => {
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const copy = COPY[lang]

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) !== "1") {
        setOpen(true)
      }
    } catch {
      setOpen(true)
    }
  }, [])

  const close = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1")
    } catch {}
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close()
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gh-year-modal-title"
        className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-white/15 dark:bg-[#0e0c18] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold tracking-wide text-violet-700 dark:text-violet-300">
              {copy.badge}
            </p>
            <h2
              id="gh-year-modal-title"
              className="mt-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white sm:text-xl"
            >
              {copy.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label={copy.closeLabel}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-[#09090F] dark:border-white/10">
          <img
            src={copy.image}
            alt={copy.alt}
            width={1200}
            height={750}
            decoding="async"
            className="block h-auto w-full"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={close}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
          >
            {copy.dismiss}
          </button>
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="primary-action inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-5 text-sm font-semibold"
          >
            <span>{copy.cta}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default GithubYearModal
