import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

// Smooth (eased) page scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
export function startSmoothScroll() {
  // lerp: how quickly the page catches up with the wheel (lower = softer, but below ~0.07 it feels laggy)
  // wheelMultiplier: distance per wheel tick
  // respectReducedMotion: false, because Lenis would otherwise make every nav link jump instantly
  // when the system has "reduce motion" on. The owner wants the glide everywhere.
  // eventsTarget: Lenis only smooths the mouse wheel, but its touch listeners make a phone wait for
  // JavaScript before every scroll. On touch screens it listens to an empty element instead, so the
  // phone's own (smoothest) scrolling runs freely and Lenis is only used for the nav links.
  const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches
  const lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.85,
    respectReducedMotion: false,
    ...(touch && { eventsTarget: document.createElement('div') }),
  })

  // Touching the screen while a nav link is gliding stops the glide, so the finger is in control
  const onTouch = () => {
    if (lenis.isScrolling === 'smooth') lenis.scrollTo(window.scrollY, { immediate: true })
  }
  if (touch) window.addEventListener('touchstart', onTouch, { passive: true })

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
    // Phones have less space above each section, so stop a little earlier to clear the floating header
    const offset = window.innerWidth < 640 ? -32 : 0
    lenis.scrollTo(link.hash === '#top' ? 0 : (target as HTMLElement), { duration: 1.6, offset })
    history.replaceState(null, '', link.hash)
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    window.removeEventListener('touchstart', onTouch)
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
