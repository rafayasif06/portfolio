import { Fragment, useRef } from 'react'
import { useMotionValue, useMotionValueEvent, useScroll } from 'motion/react'
import { projects } from '../data/profile'
import ProjectCard from './ProjectCard'
import SectionGlow from './SectionGlow'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

function StackedCard({ index }: { index: number }) {
  const isLast = index === projects.length - 1
  // Empty gap after the card. Its bottom edge is exactly where the next card starts.
  const gap = useRef<HTMLDivElement>(null)
  // 0 = next card is just entering the screen, 1 = next card fully covers this one
  const covered = useMotionValue(0)
  const { scrollY } = useScroll()

  // Read the live position on every scroll, so the tilt always matches what is on screen
  // (even when the pinned sections above change the page height).
  useMotionValueEvent(scrollY, 'change', () => {
    if (!gap.current) return
    // On phones and tablets the cards rest lower (top-22 = 88px, under the header), so "fully covered" comes sooner
    const rest = window.innerWidth < 1024 ? 88 : 0
    covered.set(clamp((window.innerHeight - gap.current.getBoundingClientRect().bottom) / (window.innerHeight - rest)))
  })

  return (
    <Fragment>
      <div className="project-wrap sticky top-22 [perspective:500px] lg:top-10">
        <ProjectCard project={projects[index]} covered={covered} />
      </div>
      {/* A separate element, not a margin: a margin makes sticky cards let go too early */}
      {!isLast && <div ref={gap} aria-hidden className="h-[20vh]" />}
    </Fragment>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-14 sm:py-28">
      <SectionGlow variant={2} />
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] sm:text-base text-primary">// Projects</p>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:mt-3 sm:text-6xl lg:text-7xl">Selected work</h2>
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-3 sm:mt-14 sm:px-6">
        {projects.map((project, i) => (
          <StackedCard key={project.name} index={i} />
        ))}
      </div>
    </section>
  )
}
