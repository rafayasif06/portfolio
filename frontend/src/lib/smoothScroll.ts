import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

// Smooth (eased) page scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
export function startSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.05, wheelMultiplier: 0.7, touchMultiplier: 0.8 }) // lower lerp = softer glide; lower multiplier = less distance per wheel tick

  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // In-page links (#services, #contact, ...) glide to their section instead of jumping
  const onClick = (e: MouseEvent) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    const target = document.querySelector(link.hash || '#top')
    if (!target) return
    e.preventDefault()
    lenis.scrollTo(link.hash === '#top' ? 0 : (target as HTMLElement), { duration: 2.2 })
    history.replaceState(null, '', link.hash)
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
