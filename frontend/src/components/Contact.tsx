import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { contact } from '../data/profile'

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
    <section id="contact" ref={root} className="relative overflow-hidden px-3 pb-6 pt-16 sm:px-4 sm:pt-36">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-surface/60 px-5 py-14 sm:px-14 sm:py-28">
        <div
          aria-hidden
          className="ct-glow pointer-events-none absolute -bottom-1/2 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/30 blur-[140px]"
        />

        <div className="relative">
          <p className="ct-fade text-base font-semibold uppercase tracking-[0.2em] text-primary">// Contact</p>
          <h2 className="mt-4 text-[clamp(2.75rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight">
            {headline.map((line) => (
              <span key={line} className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
                <span className="ct-line block">{line}</span>
              </span>
            ))}
          </h2>
          <p className="ct-fade mt-6 max-w-md text-lg text-muted">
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
            <a
              href={contact.links[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-7 py-4 text-base font-semibold transition hover:bg-white/10"
            >
              Message me on LinkedIn ↗
            </a>
          </div>

          <ul className="mt-12 grid gap-3 sm:mt-16 sm:grid-cols-3">
            {contact.links.map((link) => (
              <li key={link.label} className="ct-fade">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-primary/60 hover:bg-white/[0.06]"
                >
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-dim">{link.label}</span>
                    <span className="mt-1 block truncate font-medium">{link.handle}</span>
                  </span>
                  <span className="text-xl text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-soft">
                    ↗
                  </span>
                </a>
              </li>
            ))}
            <li className="ct-fade flex flex-col justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <span className="text-xs uppercase tracking-wider text-dim">Based in</span>
              <span className="mt-1 font-medium">{contact.location}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
