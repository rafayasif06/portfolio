import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { hero } from '../data/profile'

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Only animate when the visitor hasn't asked for reduced motion
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Intro: headline lines slide up out of their masks, then the rest fades in
        gsap
          .timeline({ defaults: { ease: 'power4.out' } })
          .from('.hero-line', { yPercent: 110, duration: 1.1, stagger: 0.12 })
          .from('.hero-fade', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.6')

        // 2. On scroll: the card shrinks and its content drifts up while the next section arrives
        gsap.to('.hero-card', {
          scale: 0.9,
          borderRadius: 48,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1.5 },
        })
        gsap.to('.hero-content', {
          yPercent: -25,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1.5 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="top" ref={root} className="h-screen p-3 sm:p-4">
      {/* Rounded red-to-black card, inspired by the nestjs.com hero */}
      <div className="hero-card relative flex h-full overflow-hidden rounded-3xl bg-[radial-gradient(120%_90%_at_0%_0%,#ea2845_0%,#7a1020_35%,#050303_75%)]">
        <div className="hero-content relative mx-auto flex w-full max-w-6xl flex-col justify-end px-6 pb-12 pt-28 sm:px-10">
          <p className="hero-fade flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 normal-case tracking-normal text-white">
              <span className="size-1.5 rounded-full bg-primary-soft" />
              Hello, world
            </span>
            I&apos;m {hero.name}
          </p>

          <h1 className="mt-4 text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-tight">
            {hero.role.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span className="hero-line block">{line}</span>
              </span>
            ))}
          </h1>

          <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="hero-fade max-w-md text-lg text-white/75">{hero.tagline}</p>
              <div className="hero-fade mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/85"
                >
                  Get in touch
                </a>
                <a
                  href={hero.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  GitHub
                </a>
              </div>
            </div>

            <dl className="hero-fade grid grid-cols-3 gap-6 border-t border-white/15 pt-5 text-sm lg:w-[480px]">
              {[
                ['Based in', hero.location],
                ['Education', hero.education],
                ['Languages', hero.languages],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-white/50">{label}</dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
