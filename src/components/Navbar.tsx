import { Languages, Menu } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { links } from "@/content/profile"
import { diagnosisHref, diagnosisLabel } from "@/lib/diagnosis"
import { BrandMark } from "./BrandMark"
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
  const altLangHref = languageHref ?? (lang === "en" ? "/es" : "/")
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
        className={`nav-glass mx-auto flex max-w-6xl items-center gap-x-2 gap-y-2 rounded-2xl border border-slate-200/80 bg-white/80 px-3 py-2.5 backdrop-blur-xl dark:border-white/10 dark:bg-[#13101f]/80 sm:px-4 ${
          lang === "es"
            ? "flex-nowrap px-2 min-[360px]:px-3 xl:max-w-none"
            : "flex-wrap"
        }`}
      >
        <a
          href={home}
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span
            className={`text-sm font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-100 ${
              lang === "es"
                ? "sr-only sm:not-sr-only sm:inline sm:max-w-[7.5rem] xl:max-w-none xl:whitespace-nowrap"
                : "max-w-[7.5rem] whitespace-nowrap min-[360px]:max-w-none"
            }`}
          >
            Gustavo Herrera
            <span className="text-violet-600 dark:text-violet-400">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-lg text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-violet-500 dark:text-slate-400 dark:hover:text-white ${
                  lang === "es" ? "px-1.5" : "px-2.5"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className={`ml-auto flex items-center ${lang === "es" ? "gap-1 sm:gap-2" : "gap-2"}`}
        >
          <a
            href={altLangHref}
            hrefLang={lang === "en" ? "es" : "en"}
            aria-label={t("nav.switchTo")}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5 ${
              lang === "es" ? "max-sm:hidden" : ""
            }`}
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{altLangLabel}</span>
          </a>
          <span className={lang === "es" ? "max-sm:hidden" : undefined}>
            <ModeToggle
              labelToDark={t("theme.toDark")}
              labelToLight={t("theme.toLight")}
            />
          </span>
          {lang === "es" && (
            <a
              href={diagnosisHref.generic}
              target="_blank"
              rel="noreferrer"
              data-analytics="click_diagnostico"
              data-placement="nav"
              className="primary-action inline-flex min-h-11 items-center whitespace-nowrap rounded-xl px-2 text-xs font-semibold sm:px-3 sm:text-sm xl:px-4"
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
            aria-label={t("cta.whatsapp")}
            className={`primary-action inline-flex min-h-11 items-center justify-center rounded-xl font-semibold ${
              lang === "es"
                ? "size-11 px-0 xl:size-auto xl:px-4 xl:text-sm"
                : "hidden px-4 text-sm xl:inline-flex"
            }`}
          >
            {lang === "es" ? (
              <>
                <FaWhatsapp className="h-4 w-4 xl:hidden" aria-hidden="true" />
                <span className="hidden xl:inline">{t("cta.whatsapp")}</span>
              </>
            ) : (
              t("cta.whatsapp")
            )}
          </a>
          <details className="nav-menu xl:hidden">
            <summary
              className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 dark:border-white/10 dark:text-slate-200 ${
                lang === "es" ? "px-2 sm:px-3" : "px-3"
              }`}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{t("nav.menu")}</span>
            </summary>
            <ul className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#13101f]">
              {lang === "es" && (
                <li className="flex items-center gap-2 border-b border-slate-200 p-1 sm:hidden dark:border-white/10">
                  <a
                    href={altLangHref}
                    hrefLang="en"
                    aria-label={t("nav.switchTo")}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 dark:border-white/10 dark:text-slate-300"
                  >
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{altLangLabel}</span>
                  </a>
                  <ModeToggle
                    labelToDark={t("theme.toDark")}
                    labelToLight={t("theme.toLight")}
                  />
                </li>
              )}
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

        {lang !== "es" && (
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
        )}
      </nav>
    </header>
  )
}

export default Navbar
