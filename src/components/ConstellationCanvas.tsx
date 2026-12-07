import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

const ConstellationCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const coarseQuery = window.matchMedia("(pointer: coarse)")

    let animationFrameId = 0
    let width = 0
    let height = 0
    let maxDistance = 160
    let lastDraw = 0
    let particles: Particle[] = []

    const mouse = { x: -9999, y: -9999 }

    const layout = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      const mobile = width < 768
      const count = mobile ? 28 : 60
      maxDistance = mobile ? 120 : 165
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.2 + 0.6,
      }))
    }

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const onMouseLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    layout()
    window.addEventListener("resize", layout)
    if (!coarseQuery.matches) {
      window.addEventListener("mousemove", onMouseMove)
      window.addEventListener("mouseleave", onMouseLeave)
    }

    const paint = (advance: boolean) => {
      const isDark = document.documentElement.classList.contains("dark")
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (advance) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }

        if (!coarseQuery.matches) {
          const mdx = p.x - mouse.x
          const mdy = p.y - mouse.y
          if (Math.abs(mdx) < 140 && Math.abs(mdy) < 140) {
            const mDist = Math.hypot(mdx, mdy)
            if (mDist < 140) {
              const alpha = (1 - mDist / 140) * (isDark ? 0.28 : 0.18)
              ctx.beginPath()
              ctx.strokeStyle = isDark
                ? `rgba(167, 139, 250, ${alpha})`
                : `rgba(124, 58, 237, ${alpha})`
              ctx.lineWidth = 0.8
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(mouse.x, mouse.y)
              ctx.stroke()
            }
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = isDark
          ? "rgba(167, 139, 250, 0.55)"
          : "rgba(15, 23, 42, 0.28)"
        ctx.fill()

        let connections = 0
        for (let j = i + 1; j < particles.length && connections < 2; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          if (Math.abs(dx) >= maxDistance || Math.abs(dy) >= maxDistance) {
            continue
          }
          const dist = Math.hypot(dx, dy)
          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * (isDark ? 0.22 : 0.12)
            ctx.beginPath()
            ctx.strokeStyle = isDark
              ? `rgba(167, 139, 250, ${alpha})`
              : `rgba(15, 23, 42, ${alpha})`
            ctx.lineWidth = 0.7
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
            connections++
          }
        }
      }
    }

    const loop = (now: number) => {
      animationFrameId = requestAnimationFrame(loop)
      if (document.hidden || now - lastDraw < 33) return
      lastDraw = now
      paint(true)
    }

    if (reducedQuery.matches) {
      paint(false)
    } else {
      animationFrameId = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", layout)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}

export default ConstellationCanvas
