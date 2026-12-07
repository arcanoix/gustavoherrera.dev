import { useEffect, useState } from "react"
import type { Lang } from "@/i18n/ui"

const ROLES: Record<Lang, string[]> = {
  en: [
    "AI Engineer.",
    "FullStack Developer.",
    "Backend Developer.",
    "Frontend Developer.",
    "Mobile Developer.",
  ],
  es: [
    "Ingeniero de IA.",
    "Desarrollador fullstack.",
    "Desarrollador backend.",
    "Desarrollador frontend.",
    "Desarrollador móvil.",
  ],
}

const listRoles = (roles: string[], lang: Lang) => {
  const clean = roles.map((role) => role.replace(/\.$/, ""))
  if (clean.length < 2) return clean[0] ?? ""
  const last = clean[clean.length - 1]
  const head = clean.slice(0, -1).join(", ")
  return lang === "es" ? `${head} y ${last}` : `${head}, and ${last}`
}

interface RoleTypewriterProps {
  lang?: Lang
}

const RoleTypewriter = ({ lang = "en" }: RoleTypewriterProps) => {
  const roles = ROLES[lang]
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState(roles[0])
  const [isDeleting, setIsDeleting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(media.matches)
    const onChange = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setDisplayText(roles[0])
      return
    }

    const currentRole = roles[roleIndex]
    let timeoutId: ReturnType<typeof setTimeout>

    if (!isDeleting && displayText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1800)
    } else if (isDeleting && displayText === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }, 280)
    } else {
      const nextLength = isDeleting
        ? displayText.length - 1
        : displayText.length + 1
      const speed = isDeleting ? 38 : 68

      timeoutId = setTimeout(() => {
        setDisplayText(currentRole.slice(0, nextLength))
      }, speed)
    }

    return () => clearTimeout(timeoutId)
  }, [displayText, isDeleting, roleIndex, reducedMotion, roles])

  return (
    <span className="inline-flex items-baseline">
      <span className="sr-only">{listRoles(roles, lang)}</span>
      <span aria-hidden="true">{displayText}</span>
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.82em] w-[0.07em] translate-y-[0.05em] bg-violet-500 dark:bg-violet-400 animate-[pulse_1s_steps(2,start)_infinite]"
        />
      )}
    </span>
  )
}

export default RoleTypewriter
