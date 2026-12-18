import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/profile'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  // After the first 40px of scrolling, the header turns into a compact floating bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Keyboard: Escape closes the menu and returns to its button
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    // Every tap in here closes the menu: the links, the bar and the full-screen layer behind it.
    // pointer-events-none: the header box is as tall as the hidden menu, so without it it would
    // swallow taps on the page under it. Only the bar, menu and dark layer take taps.
    <header onClick={() => setOpen(false)} className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-4">
      {/* Dark layer over the whole page while the menu is open. It also stops taps from reaching the page. */}
      <div
        aria-hidden
        className={`pointer-events-auto fixed inset-0 touch-none bg-black/70 transition-[opacity,visibility] duration-300 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      />

      <nav
        aria-label="Main"
        className={`pointer-events-auto relative mx-auto flex items-center justify-between transition-all duration-500 ease-out ${
          scrolled
            ? 'mt-3 h-14 max-w-4xl rounded-full border border-white/10 bg-[#0b0b0b]/95 px-5 shadow-lg shadow-black/40 lg:bg-[#0b0b0b]/80 lg:backdrop-blur-xl'
            : 'mt-3 h-20 max-w-6xl border border-transparent px-6 sm:mt-4 sm:px-10'
        }`}
      >
        <a href="#top" className="text-xl font-extrabold tracking-tight">
          Rafay<span className="text-primary">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a
              href="#contact"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/85"
            >
              Contact
            </a>
          </li>
        </ul>

        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 transition-colors active:bg-white/15 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={(e) => {
            e.stopPropagation() // otherwise the header's own click would close it again
            setOpen(!open)
          }}
        >
          {/* Two lines that turn into an X */}
          <span aria-hidden className="relative block h-2.5 w-5">
            <span className={`absolute inset-x-0 top-0 h-0.5 rounded-full bg-white transition-transform duration-300 ${open ? 'translate-y-1 rotate-45' : ''}`} />
            <span className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-white transition-transform duration-300 ${open ? '-translate-y-1 -rotate-45' : ''}`} />
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`pointer-events-auto relative mx-auto mt-2 max-h-[calc(100svh-6.5rem)] max-w-4xl origin-top overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-surface bg-[radial-gradient(circle_at_100%_0%,rgb(234_40_69/0.28),transparent_55%)] p-3 shadow-2xl shadow-black/60 transition-[opacity,translate,scale,visibility] duration-300 ease-out md:hidden ${
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-3 scale-[0.97] opacity-0'
        }`}
      >
        <ul className="px-3">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <a
                href={link.href}
                className="group flex items-center justify-between py-4 text-2xl font-bold tracking-tight transition-colors active:text-primary-soft"
              >
                {link.label}
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-5 fill-none stroke-primary stroke-2 transition-transform duration-300 group-active:translate-x-1"
                >
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="mt-4 block rounded-2xl bg-white py-4 text-center font-semibold text-black transition active:bg-white/85">
          Contact
        </a>
      </div>
    </header>
  )
}
