import { Fragment, useRef } from 'react'
import { useMotionValue, useMotionValueEvent, useScroll } from 'motion/react'
import { projects } from '../data/profile'
import ProjectCard from './ProjectCard'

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
    covered.set(clamp(1 - gap.current.getBoundingClientRect().bottom / window.innerHeight))
  })

  return (
    <Fragment>
      <div className="project-wrap sticky top-6 [perspective:500px] sm:top-10">
        <ProjectCard project={projects[index]} covered={covered} />
      </div>
      {/* A separate element, not a margin: a margin makes sticky cards let go too early */}
      {!isLast && <div ref={gap} aria-hidden className="h-[60vh]" />}
    </Fragment>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-base font-semibold uppercase tracking-[0.2em] text-primary">// Projects</p>
        <h2 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">Selected work</h2>
      </div>

      <div className="mx-auto mt-14 max-w-6xl px-3 sm:px-6">
        {projects.map((project, i) => (
          <StackedCard key={project.name} index={i} />
        ))}
      </div>
    </section>
  )
}
