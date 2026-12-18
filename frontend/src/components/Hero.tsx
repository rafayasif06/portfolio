import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { hero } from '../data/profile'
import { noise } from '../lib/noise'
import GradientFlow from './GradientFlow'
import photo from '../assets/rafay.webp'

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
          .from('.hero-line', { yPercent: 130, duration: 1.1, stagger: 0.12 })
          .from('.hero-fade', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.6')
      })

      // 2. Desktop, on scroll: the card shrinks and its content drifts up while the next section arrives.
      // Not on phones: there the text visibly outran the page and left an empty card behind.
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('.hero-card', {
          scale: 0.9,
          borderRadius: 48,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })
        gsap.to('.hero-content', {
          yPercent: -25,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="top" ref={root} className="flex min-h-svh p-3 sm:p-4">
      {/* Dark rounded card: slowly flowing red light with fine grain (CSS gradient = fallback) */}
      <div className="hero-card relative flex flex-1 overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(90%_80%_at_100%_0%,#5c0c19_0%,#22060b_45%,#050303_80%)]">
        <GradientFlow className="absolute inset-0 size-full" />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden opacity-[0.12] mix-blend-overlay lg:block" style={{ backgroundImage: noise }} />

        <div className="hero-content relative mx-auto flex w-full max-w-6xl flex-col justify-end px-6 pb-8 pt-24 sm:px-10">
          {/* Text on the left, framed portrait on the right (desktop only) */}
          <div className="my-auto grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-12">
            <div>
              <p className="hero-fade inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-sm font-semibold">
                <span className="size-1.5 rounded-full bg-primary" />
                Hello, World!
              </p>

              <h1 className="mt-4 text-[clamp(2.1rem,9vw,5.25rem)] font-extrabold leading-[0.95] tracking-tight lg:whitespace-nowrap lg:text-[min(5.4vw,4.4rem)]">
                {hero.name.map((line) => (
                  <span key={line} className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
                    <span className="hero-line block">{line}</span>
                  </span>
                ))}
              </h1>
              <p className="hero-fade mt-6 flex items-center gap-4 text-xl font-semibold text-primary sm:text-2xl">
                <span aria-hidden className="h-px w-10 bg-primary" />
                {hero.role}
              </p>
              <p className="hero-fade mt-5 max-w-md text-lg text-white/75">{hero.tagline}</p>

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

            {/* Double glass frame, same style as the project screenshots. Hidden below desktop size;
                loading="lazy" means phones don't download the photo at all. */}
            <div className="hero-fade hidden w-fit rounded-[28px] border border-white/20 bg-white/10 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_30px_60px_rgba(0,0,0,0.45)] lg:block lg:justify-self-center">
              <img
                src={photo}
                alt={hero.name.join(' ')}
                width={960}
                height={1280}
                loading="lazy"
                className="aspect-[4/5] h-[min(50vh,25rem)] w-auto rounded-[18px] border border-black/40 object-cover object-[50%_25%]"
              />
            </div>
          </div>

          <dl className="hero-fade mt-8 grid grid-cols-3 gap-6 border-t border-white/15 pt-5 text-sm">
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
    </section>
  )
}
