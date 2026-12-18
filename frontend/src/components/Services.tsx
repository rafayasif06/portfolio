import { useRef, useState } from 'react'
import type { TransitionEvent } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { services } from '../data/profile'
import Tag from './Tag'
import SectionGlow from './SectionGlow'

type Service = (typeof services)[number]

const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches

/** Photo with the description, points and tools under it.
 *  On desktop the photo height follows the screen height, so the tools stay visible on short screens. */
function Details({ service, active }: { service: Service; active: boolean }) {
  return (
    <>
      <div className="relative overflow-hidden rounded-2xl border border-white/10">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          width={1200}
          height={840}
          className={`block aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-[clamp(200px,36vh,330px)] transition-transform duration-1000 ease-out ${active ? 'scale-100' : 'scale-110'}`}
        />
        {/* Red tint, so the black-and-white photo belongs to the page */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-primary/35 via-primary/5 to-transparent" />
      </div>
      <p className="mt-5 text-white/90 lg:text-lg">{service.description}</p>
      <ul className="mt-4 grid gap-x-6 gap-y-2 text-[15px] leading-snug text-white/75 sm:grid-cols-2">
        {service.points.map((point) => (
          <li key={point} className="flex gap-2.5">
            <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
            {point}
          </li>
        ))}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-2">
        {service.tools.map((tool) => (
          <Tag key={tool}>{tool}</Tag>
        ))}
      </ul>
    </>
  )
}

/**
 * Desktop: list of services on the left; the hovered (or focused) one shows its photo on the right.
 * Phone / tablet: there is no hover, so each row opens its own photo and details when tapped.
 */
export default function Services() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(0) // null = all closed (phone only)
  const current = open ?? 0 // the one shown on the right on desktop

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Desktop: rows and photo rise into place, tied to the scroll position
      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray<HTMLElement>('.service-reveal').forEach((el) => {
          gsap.from(el, {
            y: 60,
            opacity: 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 75%', scrub: 0.8 },
          })
        })
      })
      // Phones: a short fade, once. Rows that keep moving after the finger stops make scrolling feel laggy.
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('li.service-reveal').forEach((el) => {
          gsap.from(el, { opacity: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 95%' } })
        })
      })
    },
    { scope: root },
  )

  const showOnDesktop = (i: number) => {
    if (isDesktop()) setOpen(i)
  }

  // Phone / tablet: one row open at a time. When a row above closes, everything below it moves up,
  // so for the length of the animation we scroll by the same amount and the tapped row stays put.
  const handleClick = (i: number, button: HTMLElement) => {
    if (isDesktop()) return setOpen(i)
    const top = button.getBoundingClientRect().top
    const end = performance.now() + 600
    let touched = false
    window.addEventListener('touchstart', () => (touched = true), { once: true, passive: true })
    const hold = () => {
      if (touched) return // the visitor is scrolling: let go
      const moved = button.getBoundingClientRect().top - top
      if (Math.abs(moved) > 0.5) window.scrollBy({ top: moved, behavior: 'instant' })
      if (performance.now() < end) requestAnimationFrame(hold)
    }
    requestAnimationFrame(hold)
    setOpen(open === i ? null : i)
  }

  // Opening a row changes the page height, so the sections below need new scroll positions
  const handleTransitionEnd = (e: TransitionEvent) => {
    if (e.propertyName === 'grid-template-rows') ScrollTrigger.refresh()
  }

  return (
    <section id="services" ref={root} className="relative py-14 sm:py-24 lg:py-32">
      <SectionGlow variant={0} />
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] sm:text-base text-primary">// Services</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">What I can build for you</h2>

        <div className="mt-8 border-t border-white/25 lg:mt-12 lg:grid lg:grid-cols-2 lg:gap-12 lg:pt-12">
          <ul className="lg:-mt-8">
            {services.map((service, i) => {
              const active = open === i
              return (
                <li key={service.title} onTransitionEnd={handleTransitionEnd} className="service-reveal relative border-b border-white/15 lg:last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={active}
                      onPointerEnter={() => showOnDesktop(i)}
                      onFocus={() => showOnDesktop(i)}
                      onClick={(e) => handleClick(i, e.currentTarget)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg py-6 text-left text-2xl font-semibold tracking-tight outline-none transition-colors duration-500 focus-visible:ring-2 focus-visible:ring-primary sm:text-3xl lg:py-10 xl:text-4xl ${
                        active ? 'text-white' : 'text-white/45 hover:text-white/80'
                      }`}
                    >
                      {service.title}
                      {/* Desktop: slides in beside the active row. Phone: always there, points down when open. */}
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className={`size-7 shrink-0 fill-none stroke-current transition-[rotate,translate,opacity,color] duration-500 ease-out [stroke-width:1.5] lg:size-9 ${
                          active ? 'text-primary max-lg:rotate-90' : 'lg:-translate-x-5 lg:opacity-0'
                        }`}
                      >
                        <path d="M3 12h18M14 5l7 7-7 7" />
                      </svg>
                    </button>
                  </h3>

                  {/* Phone / tablet: details open under the row */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out lg:hidden ${
                      active ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="pb-8">
                        <Details service={service} active={active} />
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          {/* Desktop: all details share one grid cell and crossfade, so the height never changes */}
          <div className="service-reveal hidden lg:grid">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`transition-[opacity,visibility] duration-500 ease-out [grid-area:1/1] ${i === current ? 'visible opacity-100' : 'invisible opacity-0'}`}
              >
                <Details service={service} active={i === current} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
