import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { experience } from '../data/profile'
import Tag from './Tag'
import SectionGlow from './SectionGlow'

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
        // (phones: rises from below, because a sideways slide makes the page wider than the screen)
        const wide = window.matchMedia('(min-width: 1024px)').matches
        gsap.utils.toArray<HTMLElement>('.exp-item').forEach((item) => {
          gsap.from(item.querySelector('.exp-card'), {
            x: wide ? 80 : 0,
            y: wide ? 0 : 30,
            opacity: 0,
            duration: wide ? 2 : 1,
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
    <section id="experience" ref={root} className="relative py-14 sm:py-28">
      <SectionGlow variant={1} />
      <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="exp-intro self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] sm:text-base text-primary">// Experience</p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:mt-3 sm:text-6xl lg:text-7xl">Where I&apos;ve worked</h2>
          <p className="mt-5 hidden max-w-sm text-muted sm:block">Startup work and freelance projects, most recent first.</p>
        </div>

        <div className="exp-list relative sm:pl-10">
          {/* Timeline: grey track with a red fill animated on scroll */}
          <div aria-hidden className="absolute bottom-2 left-[7px] top-2 hidden w-px bg-line sm:block">
            <div className="exp-line-fill h-full origin-top bg-primary" />
          </div>

          <ol className="space-y-3 sm:space-y-10">

          {experience.map((job) => (
            <li key={job.company} className="exp-item relative">
              <span aria-hidden className="exp-dot absolute -left-10 top-8 hidden size-[15px] rounded-full border-2 border-bg bg-dim sm:block" />
              <article className="exp-card rounded-2xl border border-white/10 bg-card/60 p-4 transition-colors hover:border-primary/50 sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold leading-snug sm:text-2xl">{job.role}</h3>
                    <p className="text-sm font-semibold text-primary-soft sm:mt-1 sm:text-base">{job.company}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-muted sm:px-3 sm:py-1 sm:text-sm">{job.date}</span>
                </div>
                <ul className="mt-3 space-y-1 text-sm sm:mt-6 sm:space-y-2.5 sm:text-base">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-white/75 sm:gap-3">
                      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
                  {job.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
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
