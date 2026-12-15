import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { skills } from '../data/profile'

const allSkills = skills.flatMap((g) => g.items)
const half = Math.ceil(allSkills.length / 2)
const rows = [allSkills.slice(0, half), allSkills.slice(half)]

export default function Skills() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Two endless marquee rows moving in opposite directions.
        // Each row's content is duplicated, so moving it by -50% loops seamlessly.
        const loops = gsap.utils.toArray<HTMLElement>('.sk-row').map((row, i) =>
          gsap.fromTo(
            row,
            { xPercent: i === 0 ? 0 : -50 },
            { xPercent: i === 0 ? -50 : 0, duration: 40, ease: 'none', repeat: -1 },
          ),
        )

        // Scrolling speeds the rows up (and reverses them when scrolling up), then they ease back
        let direction = 1
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            direction = self.direction
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 600, 2.5)
            loops.forEach((loop) => gsap.to(loop, { timeScale: boost * direction, duration: 0.8, overwrite: true }))
            gsap.to(loops, { timeScale: direction, duration: 2.5, delay: 0.5, ease: 'power2.out' })
          },
        })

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
    <section id="skills" ref={root} className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-base font-semibold uppercase tracking-[0.2em] text-primary">// Skills</p>
        <h2 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">Tools I work with</h2>
      </div>

      {/* Marquee rows (decorative: the same skills are listed in the grid below) */}
      <div aria-hidden className="mt-14 space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="overflow-hidden">
            <div className="sk-row flex w-max">
              {[...row, ...row].map((skill, i) => (
                <span
                  key={i}
                  className={`mr-4 shrink-0 rounded-full border px-6 py-3 text-lg font-semibold sm:text-2xl ${
                    r === 0 ? 'border-white/10 bg-card text-white' : 'border-primary/30 bg-primary/10 text-primary-soft'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Grouped skills grid: even 3-column cards on a dotted background */}
      <div className="relative mx-auto mt-16 max-w-6xl px-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]"
        />
        <div className="sk-grid relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <article
              key={g.group}
              className="sk-card group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/90 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-primary/50 sm:p-7"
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
