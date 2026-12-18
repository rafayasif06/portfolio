import { useEffect, useRef } from 'react'
import { skipFrame } from '../lib/canvasPace'

/** One glow: where it sits (0–1 of the section), its size (share of the section width),
 *  how far and how fast it drifts, and which red it uses. */
type Blob = { x: number; y: number; r: number; drift: number; speed: number; phase: number; color: string }

const RED = '234, 40, 69' // primary
const DEEP = '120, 12, 30' // darker red, so the glows aren't all the same shade

// A different layout for each section, so they don't look copied
const layouts: Blob[][] = [
  [
    { x: 0.85, y: 0.2, r: 0.45, drift: 0.08, speed: 0.13, phase: 0, color: RED },
    { x: 0.1, y: 0.75, r: 0.5, drift: 0.1, speed: 0.09, phase: 2, color: DEEP },
  ],
  [
    { x: 0.05, y: 0.3, r: 0.45, drift: 0.07, speed: 0.11, phase: 1, color: RED },
    { x: 0.9, y: 0.8, r: 0.4, drift: 0.09, speed: 0.08, phase: 4, color: DEEP },
    { x: 0.55, y: 0.55, r: 0.3, drift: 0.12, speed: 0.15, phase: 3, color: DEEP },
  ],
  [
    { x: 0.8, y: 0.5, r: 0.5, drift: 0.1, speed: 0.1, phase: 5, color: RED },
    { x: 0.15, y: 0.4, r: 0.45, drift: 0.08, speed: 0.07, phase: 1, color: DEEP },
  ],
]

/**
 * Slowly moving red glows on a canvas, behind a section's content.
 * - Drawn at 1/4 size and stretched: glows are soft anyway, so it looks the same and costs far less.
 * - Only animates while the section is on screen.
 * - Fades out at the top and bottom, so sections blend into each other with no hard line.
 */
export default function SectionGlow({ variant = 0 }: { variant?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const blobs = layouts[variant % layouts.length]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scale = 0.25
    let frame = 0
    let time = Math.random() * 100
    let last = 0

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
    }

    const draw = () => {
      const { width: w, height: h } = canvas
      // Tall sections (Projects) get their glows repeated down the page, about one set per screen
      const screen = window.innerHeight * scale
      const sets = Math.max(1, Math.round(h / screen / 1.5))
      ctx.clearRect(0, 0, w, h)
      for (let s = 0; s < sets; s++) {
        const top = (h / sets) * s
        const setH = h / sets
        blobs.forEach((b, i) => {
          // Each glow drifts on a slow figure-eight and gently breathes in size
          const t = time * b.speed + b.phase + s * 1.7
          const x = (b.x + Math.sin(t) * b.drift) * w
          const y = top + (b.y + Math.cos(t * 0.8 + i) * b.drift) * setH
          const r = b.r * Math.max(w, setH * 0.6) * (1 + Math.sin(t * 1.3) * 0.12)
          const g = ctx.createRadialGradient(x, y, 0, x, y, r)
          g.addColorStop(0, `rgba(${b.color}, 0.42)`)
          g.addColorStop(0.5, `rgba(${b.color}, 0.12)`)
          g.addColorStop(1, `rgba(${b.color}, 0)`)
          ctx.fillStyle = g
          ctx.fillRect(0, 0, w, h)
        })
      }
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (skipFrame(now, last)) return
      const seconds = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      // Slow, no flashes: reduced motion keeps it, at a third of the speed
      time += seconds * (reduced.matches ? 0.35 : 1)
      draw()
    }

    const sizer = new ResizeObserver(() => {
      resize()
      draw()
    })
    sizer.observe(canvas)

    // Run only while some of the section is on screen
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(loop)
    })
    watcher.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      sizer.disconnect()
      watcher.disconnect()
    }
  }, [variant])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
    />
  )
}
