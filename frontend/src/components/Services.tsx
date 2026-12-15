import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { services } from '../data/profile'

export default function Services() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: pin the section and move the cards sideways as the user scrolls.
      // Kept on even with reduced motion, because the movement follows the user's own scrolling.
      mm.add('(min-width: 1024px)', () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth + 64

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance() * 2.5}`, // 2.5x the scroll per pixel moved = slower slide
            pin: true,
            scrub: 0.8, // cards ease into place just behind the scrollbar
            anticipatePin: 1, // avoids a small jump when the pin starts
            invalidateOnRefresh: true, // recalculate on window resize
          },
        })
        const move = tl.to(track.current, { x: () => -distance(), ease: 'none' }, 0)
        tl.fromTo('.services-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)

        // Each card grows to full size as it slides in from the right edge
        gsap.utils.toArray<HTMLElement>('.service-card').forEach((card) => {
          gsap.fromTo(
            card,
            { scale: 0.88, opacity: 0.35 },
            {
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: move, // positions are measured along the sideways movement
                start: 'left 105%',
                end: 'left 45%',
                scrub: 0.8,
              },
            },
          )
        })
      })

      // Mobile / tablet: no pin, cards just fade up as they enter
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.service-card').forEach((card) => {
          gsap.from(card, {
            y: 40,
            opacity: 0,
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 85%' },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="services" ref={root} className="overflow-hidden py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="text-base font-semibold uppercase tracking-[0.2em] text-primary">// Services</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">What I can build for you</h2>
          <span className="hidden text-sm text-dim lg:block">Scroll →</span>
        </div>
        {/* Progress bar filled by the scroll timeline */}
        <div className="mt-6 hidden h-px w-full bg-line lg:block">
          <div className="services-progress h-full origin-left bg-primary" />
        </div>
      </div>

      <div
        ref={track}
        className="mx-auto mt-12 grid max-w-6xl gap-6 px-6 lg:mx-0 lg:flex lg:w-max lg:max-w-none lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] lg:pr-16"
      >
        {services.map((service, i) => (
          <article
            key={service.title}
            className="service-card group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-8 transition-colors hover:border-primary/60 hover:bg-card-hover/70 lg:h-[470px] lg:w-[460px]"
          >
            {/* Red glow that appears on hover */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/25"
            />
            <span className="text-6xl font-extrabold text-white/10 transition-colors group-hover:text-primary/70">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-auto pt-8 text-2xl font-bold">{service.title}</h3>
            <p className="mt-3 text-muted">{service.description}</p>
            {service.points && (
              <ul className="mt-4 space-y-1.5 text-sm text-white/75">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
            <ul className="mt-6 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <li key={tool} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                  {tool}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
