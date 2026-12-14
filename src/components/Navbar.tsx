import { Languages, Menu } from "lucide-react"
import { links } from "@/content/profile"
import { diagnosisHref, diagnosisLabel } from "@/lib/diagnosis"
import { ModeToggle } from "./ModeToggle"
import { localePaths, type Lang } from "@/i18n/ui"
import { useTranslations } from "@/i18n/utils"

interface NavbarProps {
  lang: Lang
  languageHref?: string
}

const Navbar = ({ lang, languageHref }: NavbarProps) => {
  const t = useTranslations(lang)
  const home = localePaths[lang]
  const altLangHref = languageHref ?? (lang === "en" ? "/es/" : "/")
  const altLangLabel = lang === "en" ? "ES" : "EN"

  const navLinks = [
    {
      href: lang === "es" ? "/es/servicios" : `${home}#services`,
      label: t("nav.services"),
    },
    ...(lang === "es" ? [{ href: "/es/blog", label: t("nav.blog") }] : []),
    { href: `${home}#cases`, label: t("nav.cases") },
    { href: `${home}#process`, label: t("nav.process") },
    { href: `${home}#about`, label: t("nav.about") },
    { href: `${home}#contact`, label: t("nav.contact") },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label={t("nav.primary")}
        className="nav-glass mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-slate-200/80 bg-white/80 px-3 py-2.5 backdrop-blur-xl dark:border-white/10 dark:bg-[#13101f]/80 sm:px-4"
      >
        <a
          href={home}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <span aria-hidden="true" className="brand-mark">
            GH
          </span>
          <span className="max-w-[7rem] text-sm font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-100 sm:max-w-none">
            Gustavo Herrera
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-lg px-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-violet-500 dark:text-slate-400 dark:hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={altLangHref}
            hrefLang={lang === "en" ? "es" : "en"}
            aria-label={t("nav.switchTo")}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{altLangLabel}</span>
          </a>
          <ModeToggle
            labelToDark={t("theme.toDark")}
            labelToLight={t("theme.toLight")}
          />
          {lang === "es" && (
            <a
              href={diagnosisHref.generic}
              target="_blank"
              rel="noreferrer"
              data-analytics="click_diagnostico"
              data-placement="nav"
              className="primary-action hidden min-h-11 items-center rounded-xl px-4 text-sm font-semibold xl:inline-flex"
            >
              {diagnosisLabel}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          )}
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            data-analytics="click_whatsapp"
            data-placement="nav"
            className="primary-action hidden min-h-11 items-center rounded-xl px-4 text-sm font-semibold xl:inline-flex"
          >
            {t("cta.whatsapp")}
          </a>
          <details className="nav-menu xl:hidden">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-slate-700 dark:border-white/10 dark:text-slate-200">
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{t("nav.menu")}</span>
            </summary>
            <ul className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#13101f]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>

        {lang === "es" && (
          <a
            href={diagnosisHref.generic}
            target="_blank"
            rel="noreferrer"
            data-analytics="click_diagnostico"
            data-placement="nav"
            className="primary-action inline-flex min-h-11 w-full items-center justify-center rounded-xl px-4 text-center text-sm font-semibold xl:hidden"
          >
            {diagnosisLabel}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        )}
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noreferrer"
          data-analytics="click_whatsapp"
          data-placement="nav"
          className="primary-action inline-flex min-h-11 w-full items-center justify-center rounded-xl px-4 text-sm font-semibold xl:hidden"
        >
          {t("cta.whatsapp")}
        </a>
      </nav>
    </header>
  )
}

export default Navbar
