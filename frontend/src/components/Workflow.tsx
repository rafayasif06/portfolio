import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { workflow } from '../data/profile'
import SectionGlow from './SectionGlow'

const pad = (n: number) => String(n).padStart(2, '0')

export default function Workflow() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const last = workflow.length - 1

      // Desktop: the section pins and each scroll step swaps to the next stage of the workflow
      mm.add('(min-width: 1024px)', () => {
        const steps = gsap.utils.toArray<HTMLElement>('.wf-step')
        const segments = gsap.utils.toArray<HTMLElement>('.wf-segment')
        // Boxes sit in a clipped frame: the next one waits just below it, out of sight
        // 110 instead of 100 leaves a gap (10% of a box, about 32px) between the two boxes as they slide
        gsap.set(steps.slice(1), { yPercent: 110 })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 0.6 },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * 1.2 * last}`, // ~1.2 screens of scrolling per step
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        steps.forEach((step, i) => {
          if (i === 0) return
          // Each step rests for 0.4, then changes over 0.6. The rest replaces snapping,
          // so the page never moves on its own.
          const at = i - 1 + 0.4
          // The old box slides all the way up and out while the new one slides all the way in,
          // so two boxes never overlap
          tl.to(steps[i - 1], { yPercent: -110 }, at)
            .to(step, { yPercent: 0 }, at)
            .to('.wf-numbers', { yPercent: (-100 / workflow.length) * i }, at) // big number rolls up
            .to(segments[i], { scaleX: 1 }, at)
            .to(`.wf-label-${i}`, { color: '#ffffff' }, at)
        })
        tl.to({}, { duration: 0.4 }) // rest on the last step before the section lets go
      })

      // Mobile / tablet: a simple list where each step fades up
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.wf-step').forEach((step) => {
          gsap.from(step, { y: 40, opacity: 0, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: step, start: 'top 85%' } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="workflow" ref={root} className="relative overflow-hidden py-14 sm:py-28 lg:flex lg:h-screen lg:items-center lg:py-0">
      <SectionGlow variant={0} />
      <div className="relative mx-auto grid w-full max-w-6xl gap-6 px-6 sm:gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] sm:text-base text-primary">// Workflow</p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:mt-3 sm:text-6xl lg:text-7xl">How I work</h2>

          {/* Giant step number: a column of numbers inside a mask, rolled up by the scroll timeline */}
          <div aria-hidden className="mt-6 hidden h-[15rem] overflow-hidden lg:block">
            <div className="wf-numbers">
              {workflow.map((_, i) => (
                <div
                  key={i}
                  className="h-[15rem] bg-gradient-to-b from-primary to-primary/10 bg-clip-text text-[15rem] font-extrabold leading-none tracking-tighter text-transparent"
                >
                  {pad(i + 1)}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {/* Steps: stacked in one spot on desktop (the timeline crossfades them), a compact list on mobile */}
          <ol className="relative lg:block lg:h-64 lg:overflow-hidden lg:rounded-3xl">
            {workflow.map((step, i) => (
              <li
                key={step.title}
                className="wf-step group relative flex gap-4 pb-6 last:pb-0 lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-center lg:rounded-3xl lg:bg-gradient-to-br lg:from-[#1d1d1d]/85 lg:to-[#0a0a0a]/85 lg:p-10 lg:soft-border"
              >
                {/* Phone / tablet: a short numbered list, joined by a thin line */}
                <span aria-hidden className="absolute bottom-0 left-[19px] top-10 w-px bg-primary/30 group-last:hidden lg:hidden" />
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/50 bg-primary/15 text-sm font-bold text-primary-soft lg:hidden"
                >
                  {pad(i + 1)}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight sm:text-2xl lg:text-5xl">{step.title}</h3>
                  <p className="max-w-md text-sm leading-snug text-white/75 sm:text-base lg:mt-4 lg:text-xl lg:leading-snug">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Progress: one segment per step, filled as you scroll */}
          <div className="mt-10 hidden gap-3 lg:grid" style={{ gridTemplateColumns: `repeat(${workflow.length}, 1fr)` }}>
            {workflow.map((step, i) => (
              <div key={step.title}>
                <div className="h-1 overflow-hidden rounded-full bg-line">
                  <div className="wf-segment h-full origin-left bg-primary" style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }} />
                </div>
                <p className={`wf-label-${i} mt-3 text-xs font-semibold uppercase tracking-wider ${i === 0 ? 'text-white' : 'text-dim'}`}>
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
