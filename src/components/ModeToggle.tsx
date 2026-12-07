import { Moon, Sun } from "lucide-react"

interface ModeToggleProps {
  labelToDark: string
  labelToLight: string
}

export function ModeToggle({ labelToDark, labelToLight }: ModeToggleProps) {
  const toggleTheme = () => {
    const next = document.documentElement.classList.contains("dark")
      ? "light"
      : "dark"
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      localStorage.setItem("theme", next)
    } catch {
      /* Storage can be blocked in private mode; the class still updates. */
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-transparent dark:text-slate-100 dark:hover:bg-white/5"
    >
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
      <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <span className="theme-name theme-name-to-dark">{labelToDark}</span>
      <span className="theme-name theme-name-to-light">{labelToLight}</span>
    </button>
  )
}
