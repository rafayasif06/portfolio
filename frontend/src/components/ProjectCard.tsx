import { useRef, useState } from 'react'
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
  const [active, setActive] = useState(0)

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

  const columns = [
    { title: 'Overview', text: project.description || `Live website at ${domain(project.url)}.` },
    { title: 'Tech stack', text: project.stack.length ? project.stack.join(', ') : 'Details coming soon.' },
    { title: 'My role', text: project.role || 'Details coming soon.' },
  ]

  return (
    <motion.article
      className="project-card relative flex h-[calc(100vh-48px)] flex-col overflow-hidden rounded-[24px] [backface-visibility:hidden] [will-change:transform] sm:h-[calc(100vh-80px)]"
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
          <p className="mt-3 max-w-2xl font-mono text-sm leading-relaxed text-white/90 sm:text-base">
            {project.description || domain(project.url)}
          </p>

          {/* Double glass frame around the screenshot, cut off by the bottom panel */}
          <div className="mt-6 w-full max-w-4xl rounded-t-[28px] border border-b-0 border-white/20 bg-white/10 p-2 pb-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] sm:p-3 sm:pb-0">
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

      {/* Bottom: three columns, the hovered one is highlighted */}
      <div
        className="relative grid shrink-0 grid-cols-1 gap-6 px-8 py-6 sm:grid-cols-3 sm:gap-10 sm:px-14"
        style={{ background: 'radial-gradient(circle at 75% 50%, rgba(40, 40, 40, 1), #191919 25%)' }}
      >
        {columns.map((col, i) => (
          <div
            key={col.title}
            onMouseEnter={() => setActive(i)}
            className={`transition-colors duration-300 ${i === active ? 'text-white' : 'text-white/35'} ${i > 0 ? 'hidden sm:block' : ''}`}
          >
            <h4 className="text-xl font-medium sm:text-2xl">{col.title}</h4>
            <p className="mt-2 font-mono text-sm leading-relaxed sm:text-base">{col.text}</p>
          </div>
        ))}
      </div>
    </motion.article>
  )
}
