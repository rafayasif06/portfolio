import { useRef } from 'react'
import { motion, useTransform, type MotionValue } from 'motion/react'
import { gsap } from '../lib/gsap'
import { noise } from '../lib/noise'
import type { projects } from '../data/profile'

type Project = (typeof projects)[number]

const domain = (url: string) => new URL(url).hostname.replace(/^www\./, '')

// Card backgrounds, alternating like the nestjs.com feature cards
const tones = {
  red: 'linear-gradient(135deg, #8f1426 0%, #c4223b 50%, #8f1426 100%)',
  dark: 'linear-gradient(135deg, #111111 0%, #202020 50%, #111111 100%)',
}

// Small heading above each part of the bottom panel
const label = 'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-soft'

type Props = {
  project: Project
  covered: MotionValue<number> // 0 to 1: how far the next card has slid over this one
}

export default function ProjectCard({ project, covered }: Props) {
  // As the next card covers this one, it shrinks, tilts back and darkens
  const scale = useTransform(covered, [0, 1], [1, 0.8])
  const rotateX = useTransform(covered, [0, 1], [0, 8])
  const rotateY = useTransform(covered, [0, 1], [0, -2])
  const shade = useTransform(covered, [0, 1], [0, 0.55])
  // Fades out at the very end, so its tilted corners don't poke out behind the next card
  const opacity = useTransform(covered, [0.7, 0.93], [1, 0])

  const showcase = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const light = useRef<HTMLDivElement>(null)

  // White circle that follows the mouse over the screenshot area (replaces the normal cursor)
  // (plain event handlers: they only run on mouse events, never during render)
  function move(e: React.MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    gsap.to(cursor.current, { x, y, duration: 0.35, ease: 'power3.out' })
    gsap.to(light.current, { x, y, duration: 0.9, ease: 'power3.out' }) // the glow trails behind the cursor
  }
  function show(visible: boolean) {
    gsap.to(cursor.current, { scale: visible ? 1 : 0, duration: 0.3, ease: 'power3.out' })
    gsap.to(light.current, { opacity: visible ? 1 : 0, duration: 0.6 })
  }

  return (
    <motion.article
      className="project-card relative flex h-[min(600px,calc(100svh-7rem))] flex-col overflow-hidden rounded-[24px] [backface-visibility:hidden] [will-change:transform] sm:h-[min(760px,calc(100svh-7rem))] lg:h-[calc(100vh-80px)]"
      style={{ background: tones[project.tone], scale, rotateX, rotateY, opacity, transformOrigin: '50% 0%' }}
    >
      {/* Top: title, description and framed screenshot */}
      <div
        ref={showcase}
        className="relative flex-1 overflow-hidden"
        onMouseMove={move}
        onMouseEnter={() => show(true)}
        onMouseLeave={() => show(false)}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(255,255,255,0.55),transparent_38%)]"
        />
        {/* Glow that follows the mouse. These cards are solid, so the page light can't show through. */}
        <div
          ref={light}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 -ml-80 -mt-80 size-[40rem] rounded-full opacity-0"
          style={{
            background: `radial-gradient(closest-side, ${project.tone === 'red' ? 'rgba(255,150,150,0.45)' : 'rgba(234,40,69,0.5)'}, transparent)`,
          }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.085]" style={{ backgroundImage: noise }} />

        <div className="relative z-10 flex h-full flex-col items-center px-6 pt-10 text-center sm:px-16">
          <h3 className="text-5xl tracking-tight sm:text-7xl">{project.name}</h3>
          <p className="mb-6 mt-3 max-w-2xl font-mono text-sm leading-relaxed text-white/90 sm:text-base lg:mb-0">
            {domain(project.url)}
          </p>

          {/* Double glass frame around the screenshot, cut off by the bottom panel */}
          <div className="mt-auto w-full max-w-4xl shrink-0 rounded-t-[28px] border border-b-0 border-white/20 bg-white/10 p-2 pb-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] sm:p-3 lg:mt-6 sm:pb-0">
            <div className="rounded-t-[22px] border border-b-0 border-white/15 bg-white/5 p-2 pb-0 sm:p-4 sm:pb-0">
              <img
                src={project.image}
                alt={`Screenshot of the ${project.name} website`}
                loading="lazy"
                width={1600}
                height={1029}
                className="block w-full rounded-t-[12px] border border-b-0 border-black/40"
              />
            </div>
          </div>
        </div>

        {/* Whole top area links to the live site, with the custom cursor */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name} (opens in a new tab)`}
          className="absolute inset-0 z-[101] cursor-none"
        />
        <div
          ref={cursor}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-[102] -ml-12 -mt-12 flex size-24 scale-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-black"
        >
          Visit ↗
        </div>
      </div>

      {/* Black overlay that fades in while the next card covers this one */}
      <motion.div aria-hidden style={{ opacity: shade }} className="project-shade pointer-events-none absolute inset-0 z-[103] bg-black" />

      {/* Bottom: what the site is, and the tools it is built with */}
      <div
        className="relative grid shrink-0 gap-5 border-t border-white/10 px-6 py-6 sm:grid-cols-2 sm:gap-0 sm:px-0 sm:py-8"
        style={{ background: 'radial-gradient(circle at 100% 0%, rgba(234, 40, 69, 0.16), transparent 45%), #141414' }}
      >
        <div className="sm:px-10 lg:px-14">
          <h4 className={label}>
            <span aria-hidden className="h-px w-6 bg-primary" />
            Overview
          </h4>
          <p className="mt-3 text-base leading-snug text-white/90 sm:text-lg lg:text-xl">{project.description}</p>
        </div>

        <div className="sm:border-l sm:border-white/10 sm:px-10 lg:px-14">
          <h4 className={label}>
            <span aria-hidden className="h-px w-6 bg-primary" />
            Tech stack
          </h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-white/90 transition-colors duration-300 hover:border-primary/70 hover:bg-primary/15 sm:px-4 sm:py-2"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  )
}
