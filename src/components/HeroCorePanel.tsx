import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react"
import type { Lang } from "@/i18n/ui"

interface HeroCorePanelProps {
  lang: Lang
}

interface ServiceNode {
  id: string
  label: string
  stack: string
  detail: string
}

const SERVICES: Record<Lang, ServiceNode[]> = {
  en: [
    {
      id: "ai",
      label: "AI & Agents",
      stack: "Python · n8n · Make · OpenAI · Anthropic",
      detail:
        "Autonomous AI agents and LLM workflows tailored to business rules.",
    },
    {
      id: "rag",
      label: "RAG Systems",
      stack: "FastAPI · pgvector · Embeddings",
      detail:
        "Semantic search and grounded retrieval over enterprise documents.",
    },
    {
      id: "saas",
      label: "SaaS Platforms",
      stack: "Next.js · Laravel · PostgreSQL",
      detail:
        "Multi-tenant SaaS products built from architecture to production.",
    },
    {
      id: "apis",
      label: "REST APIs",
      stack: "Go · Python · Laravel · Docker",
      detail:
        "High-throughput APIs, CRM integrations, and microservices with zero-downtime deploys.",
    },
    {
      id: "dashboards",
      label: "Dashboards",
      stack: "React · TypeScript · Tailwind CSS",
      detail: "Real-time operational panels, analytics, and admin workflows.",
    },
    {
      id: "mobile",
      label: "Mobile Apps",
      stack: "React Native · Flutter · Kotlin",
      detail: "Cross-platform and native mobile experiences.",
    },
    {
      id: "webs",
      label: "Web Apps",
      stack: "Astro · React · Vue.js",
      detail: "Fast, accessible, SEO-ready web applications.",
    },
    {
      id: "cfdi",
      label: "CFDI 4.0",
      stack: "Go · Kubernetes · SAT Compliance",
      detail: "Mexican electronic billing systems at 300 TPS.",
    },
  ],
  es: [
    {
      id: "ai",
      label: "IA y Agentes",
      stack: "Python · n8n · Make · OpenAI · Anthropic",
      detail: "Agentes autónomos y flujos con LLMs adaptados al negocio.",
    },
    {
      id: "rag",
      label: "Sistemas RAG",
      stack: "FastAPI · pgvector · Embeddings",
      detail:
        "Búsqueda semántica y recuperación precisa sobre datos empresariales.",
    },
    {
      id: "saas",
      label: "SaaS",
      stack: "Next.js · Laravel · PostgreSQL",
      detail:
        "Plataformas SaaS multi-tenant desde la arquitectura hasta producción.",
    },
    {
      id: "apis",
      label: "APIs REST",
      stack: "Go · Python · Laravel · Docker",
      detail:
        "Microservicios, integraciones con CRM y APIs de alto rendimiento sin tiempo de inactividad.",
    },
    {
      id: "dashboards",
      label: "Dashboards",
      stack: "React · TypeScript · Tailwind CSS",
      detail:
        "Paneles operativos, analítica y flujos administrativos en tiempo real.",
    },
    {
      id: "mobile",
      label: "Apps móviles",
      stack: "React Native · Flutter · Kotlin",
      detail: "Experiencias móviles nativas y multiplataforma.",
    },
    {
      id: "webs",
      label: "Webs",
      stack: "Astro · React · Vue.js",
      detail: "Aplicaciones web rápidas, accesibles y optimizadas para SEO.",
    },
    {
      id: "cfdi",
      label: "CFDI 4.0",
      stack: "Go · Kubernetes · Cumplimiento SAT",
      detail: "Facturación electrónica en México a 300 TPS.",
    },
  ],
}

const HeroCorePanel = ({ lang }: HeroCorePanelProps) => {
  const nodes = SERVICES[lang]
  const [activeId, setActiveId] = useState<string>("ai")
  const [isPaused, setIsPaused] = useState(false)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([])
  const lineRefs = useRef<(SVGLineElement | null)[]>([])
  const angleRef = useRef(0)
  const activeIdRef = useRef(activeId)
  const pausedRef = useRef(isPaused)
  activeIdRef.current = activeId
  pausedRef.current = isPaused

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0]

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    const panel = event.currentTarget
    const bounds = panel.getBoundingClientRect()
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - bounds.left) / bounds.width)
    )
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - bounds.top) / bounds.height)
    )
    panel.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`)
    panel.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`)
  }

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const mobileQuery = window.matchMedia("(max-width: 639px)")
    let frameId = 0
    let lastTime = performance.now()
    let onScreen = true

    const clearInline = () => {
      stage.classList.remove("is-animating")
      nodeRefs.current.forEach((btn) => {
        if (!btn) return
        btn.style.transform = ""
        btn.style.opacity = ""
        btn.style.filter = ""
        btn.style.zIndex = ""
      })
    }

    const positionNodes = (advance: boolean, now: number) => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      if (!w || !h) return

      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      if (advance && !pausedRef.current) {
        angleRef.current += dt * 0.22
      }

      const cx = w / 2
      const cy = h / 2
      const rx = w * 0.37
      const ry = h * 0.33

      nodes.forEach((node, idx) => {
        const theta = angleRef.current + (idx / nodes.length) * Math.PI * 2
        const x = cx + Math.cos(theta) * rx
        const y = cy + Math.sin(theta) * ry
        const btn = nodeRefs.current[idx]
        if (btn) {
          const depth = (Math.sin(theta) + 1) / 2
          const emphasized =
            node.id === activeIdRef.current || document.activeElement === btn
          const scale = emphasized ? 1 : 0.78 + depth * 0.22
          btn.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
          btn.style.opacity = String(emphasized ? 1 : 0.45 + depth * 0.55)
          btn.style.zIndex = String(20 + Math.round(depth * 10))
        }
        const line = lineRefs.current[idx]
        if (line) {
          line.setAttribute("x1", String(cx))
          line.setAttribute("y1", String(cy))
          line.setAttribute("x2", String(x))
          line.setAttribute("y2", String(y))
        }
      })
    }

    const tick = (now: number) => {
      frameId = requestAnimationFrame(tick)
      if (document.hidden || !onScreen || now - lastTime < 32) return
      positionNodes(!reducedQuery.matches, now)
    }

    const stop = () => {
      cancelAnimationFrame(frameId)
    }

    const start = () => {
      stop()
      if (mobileQuery.matches || reducedQuery.matches) {
        clearInline()
        return
      }
      stage.classList.add("is-animating")
      lastTime = performance.now()
      positionNodes(false, lastTime)
      frameId = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      lastTime = performance.now()
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      lastTime = performance.now()
    })
    observer.observe(stage)
    start()

    mobileQuery.addEventListener("change", start)
    reducedQuery.addEventListener("change", start)
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      stop()
      observer.disconnect()
      mobileQuery.removeEventListener("change", start)
      reducedQuery.removeEventListener("change", start)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [nodes])

  return (
    <div
      data-ui="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--tilt-x", "0deg")
        event.currentTarget.style.setProperty("--tilt-y", "0deg")
      }}
      className="glass-panel hero-core relative overflow-hidden rounded-2xl p-4 sm:p-5"
    >
      {/* Corner HUD brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-violet-500/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-violet-500/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-violet-500/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-violet-500/40"
      />

      {/* Top HUD Bar */}
      <div className="flex items-center justify-between px-1 text-xs tracking-[0.18em] text-slate-500 dark:text-slate-400">
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          ARCANOIX // CORE
        </span>
        <span className="inline-flex items-center gap-1.5 text-violet-600 dark:text-violet-400">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          {lang === "es" ? "en línea" : "online"}
        </span>
      </div>

      {/* Orbital Network Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="orbit-stage relative my-4 h-[330px] w-full overflow-hidden rounded-xl"
      >
        {/* Elliptical orbital rings */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 62.5"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <ellipse
            cx="50"
            cy="31.25"
            rx="37"
            ry="20.5"
            fill="none"
            stroke="rgba(167, 139, 250, 0.28)"
            strokeWidth="0.3"
            strokeDasharray="1 1.5"
            vectorEffect="non-scaling-stroke"
          />
          <ellipse
            cx="50"
            cy="31.25"
            rx="27"
            ry="14.5"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="0.3"
            vectorEffect="non-scaling-stroke"
            className="text-slate-500 dark:text-white"
          />
        </svg>

        {/* Dynamic connector beams */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {nodes.map((node, idx) => {
            const isActive = node.id === activeId
            return (
              <line
                key={node.id}
                ref={(el) => {
                  lineRefs.current[idx] = el
                }}
                stroke={isActive ? "#a78bfa" : "currentColor"}
                strokeOpacity={isActive ? 0.8 : 0.16}
                strokeWidth={isActive ? 1.4 : 0.9}
                strokeDasharray="2 4"
                className="orbit-beam text-slate-500 dark:text-slate-400 transition-opacity duration-200"
              />
            )
          })}
        </svg>

        {/* Stationary centered radar + counter-rotating rings + core emblem */}
        <div
          aria-hidden="true"
          className="orbit-core pointer-events-none absolute left-1/2 top-1/2 z-10 aspect-square h-[48%] -translate-x-1/2 -translate-y-1/2"
        >
          <span className="core-halo" />
          {/* Rotating radar sweep */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full origin-center animate-[spin_6s_linear_infinite] text-violet-500/25"
          >
            <path d="M50 50 L50 2 A48 48 0 0 1 91.5 26 Z" fill="currentColor" />
          </svg>

          {/* Outer dashed ring */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full origin-center animate-[spin_14s_linear_infinite]"
          >
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="rgba(167, 139, 250, 0.5)"
              strokeWidth="0.7"
              strokeDasharray="2 6"
            />
          </svg>

          {/* Inner counter-rotating ring */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-[16%] h-[68%] w-[68%] origin-center animate-[spin_9s_linear_infinite_reverse]"
          >
            <circle
              cx="50"
              cy="50"
              r="47"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="0.9"
              strokeDasharray="30 12 4 12"
              className="text-slate-500 dark:text-white"
            />
          </svg>

          {/* Center Core Emblem */}
          <div className="core-emblem absolute inset-[30%] flex items-center justify-center rounded-2xl text-lg font-bold tracking-tighter">
            GH
          </div>
        </div>

        {/* Orbiting Service Nodes */}
        {nodes.map((node, idx) => {
          const isActive = node.id === activeId
          return (
            <button
              key={node.id}
              ref={(el) => {
                nodeRefs.current[idx] = el
              }}
              type="button"
              onMouseEnter={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onClick={() => setActiveId(node.id)}
              style={
                {
                  "--orbit-x": `${50 + Math.cos((idx / nodes.length) * Math.PI * 2) * 37}%`,
                  "--orbit-y": `${50 + Math.sin((idx / nodes.length) * Math.PI * 2) * 33}%`,
                } as CSSProperties
              }
              className={`absolute left-0 top-0 z-20 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                isActive
                  ? "border-violet-400/60 bg-violet-700 text-white shadow-[0_0_24px_rgba(139,92,246,0.25)]"
                  : "border-violet-300/60 bg-white/90 text-slate-700 hover:border-violet-500/50 hover:text-slate-900 dark:border-white/15 dark:bg-[#1d172e]/75 dark:text-slate-200 dark:hover:text-white"
              }`}
            >
              {node.label}
            </button>
          )
        })}
      </div>

      {/* Bottom Live Readout */}
      <div className="flex min-h-28 flex-col justify-center gap-1.5 rounded-xl border border-violet-500/10 bg-violet-50/70 px-4 py-3 dark:bg-black/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-violet-600 dark:text-violet-400">
            {activeNode.label}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {activeNode.stack}
          </span>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          {activeNode.detail}
        </p>
      </div>
    </div>
  )
}

export default HeroCorePanel
