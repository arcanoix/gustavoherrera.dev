import { useEffect, useRef, useState } from "react"
import { CaseStudiesIndex } from "./CaseStudiesIndex"
import { CaseStudiesSplit } from "./CaseStudiesSplit"
import { CaseStudiesStacked } from "./CaseStudiesStacked"
import type { CaseStudiesVariantProps } from "./types"
import "./picker.css"

const VARIANTS = [
  { id: "stacked", label: "Stacked" },
  { id: "split", label: "Split" },
  { id: "index", label: "Index" },
] as const

type VariantId = (typeof VARIANTS)[number]["id"]

function isVariantId(value: string | null): value is VariantId {
  return VARIANTS.some((variant) => variant.id === value)
}

function getVariantFromLocation(): VariantId {
  if (typeof window === "undefined") return "stacked"
  const param = new URLSearchParams(window.location.search).get("__variant")
  return isVariantId(param) ? param : "stacked"
}

export default function CaseStudiesHarness(props: CaseStudiesVariantProps) {
  const [active, setActive] = useState<VariantId>("stacked")
  const [pickerHidden, setPickerHidden] = useState(false)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  function selectVariant(next: VariantId, updateHistory = true) {
    setActive(next)
    if (updateHistory && typeof window !== "undefined") {
      const url = new URL(window.location.href)
      url.searchParams.set("__variant", next)
      window.history.replaceState(null, "", url.toString())
    }
    buttonRefs.current[next]?.scrollIntoView({ block: "nearest" })
  }

  useEffect(() => {
    const initial = getVariantFromLocation()
    setActive(initial)

    const onPopState = () => {
      setActive(getVariantFromLocation())
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return
      }

      const target = event.target as HTMLElement | null
      if (target) {
        const tag = target.tagName
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable
        ) {
          return
        }
      }

      if (event.key === "h" || event.key === "H") {
        setPickerHidden((prev) => !prev)
        return
      }

      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowRight" ||
        event.key === "ArrowUp" ||
        event.key === "ArrowLeft"
      ) {
        event.preventDefault()
        const step =
          event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1
        const currentIndex = VARIANTS.findIndex((v) => v.id === active)
        const nextIndex =
          (currentIndex + step + VARIANTS.length) % VARIANTS.length
        selectVariant(VARIANTS[nextIndex].id)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [active])

  return (
    <div
      className={`variant-page${pickerHidden ? " variant-picker-hidden" : ""}`}
    >
      <div className="variant-layout">
        <nav className="variant-picker" aria-label="Variants">
          <div
            className="variant-picker-group"
            role="group"
            aria-labelledby="variants-structure"
          >
            <span className="variant-picker-heading" id="variants-structure">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3v4a3 3 0 0 0 3 3h7" />
                <path d="m10 7 3 3-3 3" />
              </svg>
              Structure
            </span>
            {VARIANTS.map((variant) => (
              <button
                key={variant.id}
                ref={(el) => {
                  buttonRefs.current[variant.id] = el
                }}
                type="button"
                data-variant={variant.id}
                aria-pressed={active === variant.id}
                onClick={() => selectVariant(variant.id)}
              >
                {variant.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="variant-picker-select">
          <select
            aria-label="Variant"
            value={active}
            onChange={(event) => {
              const value = event.target.value
              if (isVariantId(value)) selectVariant(value)
            }}
          >
            <optgroup label="Structure">
              {VARIANTS.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.label}
                </option>
              ))}
            </optgroup>
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </div>

        <div className="variant-stage">
          {active === "stacked" && <CaseStudiesStacked {...props} />}
          {active === "split" && <CaseStudiesSplit {...props} />}
          {active === "index" && <CaseStudiesIndex {...props} />}
        </div>
      </div>
    </div>
  )
}
