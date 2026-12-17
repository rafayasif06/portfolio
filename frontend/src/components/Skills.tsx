import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { skills } from '../data/profile'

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
    <section id="skills" ref={root} className="relative overflow-hidden py-20 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-base font-semibold uppercase tracking-[0.2em] text-primary">// Skills</p>
        <h2 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">Tools I work with</h2>
      </div>

      {/* Grouped skills grid: even 3-column cards on a dotted background */}
      <div className="relative mx-auto mt-10 max-w-6xl px-6 sm:mt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]"
        />
        <div className="sk-grid relative grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <article
              key={g.group}
              className="sk-card group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card/50 p-6 transition-colors duration-500 hover:border-primary/50 sm:p-7"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-primary/0 blur-3xl transition-colors duration-700 group-hover:bg-primary/20"
              />
              <p className="font-mono text-xs text-dim">
                <span className="text-primary">{String(i + 1).padStart(2, '0')}</span>
              </p>
              <h3 className="mb-5 mt-2 text-xl font-bold tracking-tight">{g.group}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={`${g.group} skills`}>
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-card px-3 py-1.5 font-mono text-xs text-muted transition-colors group-hover:border-white/15 group-hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
