import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { contact } from '../data/profile'
import SectionGlow from './SectionGlow'

const headline = ["Let's build", 'something great.']

export default function Contact() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%' } })
          .from('.ct-line', { yPercent: 130, duration: 1.8, ease: 'power4.out', stagger: 0.2 })
          .from('.ct-fade', { y: 30, opacity: 0, duration: 1.6, ease: 'power2.out', stagger: 0.15 }, '-=1')
      })

      // The red glow drifts slightly as the section scrolls through
      gsap.fromTo('.ct-glow', { yPercent: 30 }, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      })
    },
    { scope: root },
  )

  return (
    <section id="contact" ref={root} className="relative overflow-hidden px-3 pb-6 pt-8 sm:px-4 sm:pt-20">
      <SectionGlow variant={2} />
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-surface/60 px-5 py-14 sm:px-14 sm:py-24">
        <div
          aria-hidden
          className="ct-glow pointer-events-none absolute -bottom-1/2 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/30 blur-[140px]"
        />

        <div className="relative">
          <p className="ct-fade text-sm font-semibold uppercase tracking-[0.2em] sm:text-base text-primary">// Contact</p>
          <h2 className="mt-4 text-[clamp(2.75rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight">
            {headline.map((line) => (
              <span key={line} className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
                <span className="ct-line block">{line}</span>
              </span>
            ))}
          </h2>
          <p className="ct-fade mt-6 max-w-xl text-lg text-white/75">
            Have a project in mind or a role to talk about? Let's connect.
          </p>

          <div className="ct-fade mt-10 flex flex-wrap gap-3">
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="rounded-full bg-white px-7 py-4 text-base font-semibold text-black transition hover:bg-white/85"
              >
                {contact.email}
              </a>
            )}
            {contact.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-7 py-4 text-base font-semibold transition hover:bg-white/10"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
