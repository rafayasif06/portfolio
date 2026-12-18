import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { skills } from '../data/profile'
import Tag from './Tag'
import SectionGlow from './SectionGlow'

export default function Skills() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Skill group cards rise in one after another
        gsap.from('.sk-card', {
          y: 50,
          opacity: 0,
          duration: 1.8,
          ease: 'power2.out',
          stagger: 0.18,
          scrollTrigger: { trigger: '.sk-grid', start: 'top 80%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="skills" ref={root} className="relative overflow-hidden py-14 sm:py-28">
      <SectionGlow variant={1} />
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] sm:text-base text-primary">// Skills</p>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:mt-3 sm:text-6xl lg:text-7xl">Tools I work with</h2>
      </div>

      {/* Grouped skills grid: even 3-column cards on a dotted background */}
      <div className="relative mx-auto mt-6 max-w-6xl px-6 sm:mt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]"
        />
        <div className="sk-grid relative grid gap-3 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <article
              key={g.group}
              className="sk-card group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card/50 p-4 transition-colors duration-500 hover:border-primary/50 sm:p-7"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-primary/0 blur-3xl transition-colors duration-700 group-hover:bg-primary/20"
              />
              <h3 className="mb-3 text-lg sm:mb-5 sm:text-xl font-bold tracking-tight">{g.group}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={`${g.group} skills`}>
                {g.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
