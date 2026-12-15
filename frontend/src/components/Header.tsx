import { useEffect, useState } from 'react'
import { navLinks } from '../data/profile'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // After the first 40px of scrolling, the header turns into a compact floating bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex items-center justify-between transition-all duration-500 ease-out ${
          scrolled
            ? 'mt-3 h-14 max-w-4xl rounded-full border border-white/10 bg-[#0b0b0b]/80 px-5 shadow-lg shadow-black/40 backdrop-blur-xl'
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
          type="button"
          className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="mx-auto mt-2 max-w-4xl rounded-2xl border border-white/10 bg-[#0b0b0b]/95 p-3 backdrop-blur-xl md:hidden">
          {[...navLinks, { label: 'Contact', href: '#contact' }].map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 text-white/80 hover:bg-white/10">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
