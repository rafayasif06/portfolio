import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { projects } from '../data/profile'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // Every card except the last one tilts back and shrinks while the next card slides over it.
      // Driven by the user's own scrolling, so it stays on with reduced motion.
      const wraps = gsap.utils.toArray<HTMLElement>('.project-wrap')
      wraps.slice(0, -1).forEach((wrap, i) => {
        const card = wrap.querySelector('.project-card')
        const shade = wrap.querySelector('.project-shade')
        const scroll = { trigger: wraps[i + 1], start: 'top bottom', end: 'top 40px', scrub: 2 }

        // Only transform + opacity are animated: the GPU handles these without repainting the card
        gsap.to(card, { scale: 0.8, rotationX: 8, rotationY: -2, ease: 'none', force3D: true, scrollTrigger: scroll })
        // Darkening is a black overlay fading in, instead of an expensive filter: brightness()
        gsap.to(shade, { opacity: 0.55, ease: 'none', scrollTrigger: { ...scroll } })
      })
    },
    { scope: root },
  )

  return (
    <section id="projects" ref={root} className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-base font-semibold uppercase tracking-[0.2em] text-primary">// Projects</p>
        <h2 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">Selected work</h2>
      </div>

      <div className="mx-auto mt-14 max-w-6xl px-3 sm:px-6">
        {projects.map((project, i) => (
          // Each wrapper sticks to the top, so the next card scrolls up over it
          <div
            key={project.name}
            className={`project-wrap sticky top-6 [perspective:500px] sm:top-10 ${i < projects.length - 1 ? 'mb-[90vh]' : ''}`}
          >
            <ProjectCard project={project} index={i} total={projects.length} />
          </div>
        ))}
      </div>
    </section>
  )
}
