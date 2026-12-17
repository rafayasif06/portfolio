import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { experience } from '../data/profile'

export default function Experience() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: the heading column stays pinned while the timeline scrolls past it
      mm.add('(min-width: 1024px)', () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: '.exp-list',
            start: 'top 140px',
            end: 'bottom 70%',
            pin: '.exp-intro',
            pinSpacing: false,
          },
        })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // The red timeline line fills as you scroll through the list
        gsap.fromTo(
          '.exp-line-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.exp-list', start: 'top 75%', end: 'bottom 55%', scrub: 0.8 },
          },
        )

        // Each entry slides in, and its dot lights up when it reaches the middle of the screen
        gsap.utils.toArray<HTMLElement>('.exp-item').forEach((item) => {
          gsap.from(item.querySelector('.exp-card'), {
            x: 80,
            opacity: 0,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 80%' },
          })
          gsap.to(item.querySelector('.exp-dot'), {
            backgroundColor: '#ea2845',
            boxShadow: '0 0 0 6px rgba(234,40,69,0.2)',
            duration: 1.2,
            scrollTrigger: { trigger: item, start: 'top 70%', toggleActions: 'play none none reverse' },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="experience" ref={root} className="relative py-20 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="exp-intro self-start">
          <p className="text-base font-semibold uppercase tracking-[0.2em] text-primary">// Experience</p>
          <h2 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">Where I&apos;ve worked</h2>
          <p className="mt-5 max-w-sm text-muted">Startup work and freelance projects, most recent first.</p>
        </div>

        <div className="exp-list relative pl-7 sm:pl-10">
          {/* Timeline: grey track with a red fill animated on scroll */}
          <div aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line">
            <div className="exp-line-fill h-full origin-top bg-primary" />
          </div>

          <ol className="space-y-6 sm:space-y-10">

          {experience.map((job) => (
            <li key={job.company} className="exp-item relative">
              <span aria-hidden className="exp-dot absolute -left-7 top-8 sm:-left-10 size-[15px] rounded-full border-2 border-bg bg-dim" />
              <article className="exp-card rounded-3xl border border-white/10 bg-card/60 p-5 transition-colors hover:border-primary/50 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-bold">{job.role}</h3>
                    <p className="mt-1 font-semibold text-primary-soft">{job.company}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-sm text-muted">{job.date}</span>
                </div>
                <ul className="mt-6 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-muted">
                      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
