# Site Plan

Single page, dark only (for now). Content comes from `profile.md`.

## Section order

| # | Section | Anchor | Content |
|---|---|---|---|
| 1 | Hero | `#top` | Name, role, one-line tagline, education, languages, 2 buttons. Minimal. |
| 2 | Services | `#services` | 4 cards: Frontend & Animation, Full-Stack, Web Scraping, AI Automation |
| 3 | Experience | `#experience` | Timeline: role, company, dates, short bullets, tech tags |
| 4 | Projects | `#projects` | 4 cards: name, one-liner, stack tags, live link |
| 5 | Workflow | `#workflow` | 5 numbered steps (01–05) |
| 6 | Skills | `#skills` | Grouped tags (Languages, Frontend, Animation, Backend, …) |
| 7 | Contact | `#contact` | Email, GitHub, LinkedIn, location |

- **Navbar:** sticky, logo left, section links right, matching the order above.
- **AI chatbot:** floating "Ask me" button (bottom right). Not a section.

## Theme (from nestjs.com)

| Token | Hex | Use |
|---|---|---|
| `bg` | `#050303` | Page background |
| `surface` | `#0B0B0B` | Section bands |
| `card` | `#181818` | Cards |
| `card-hover` | `#1E1C1C` | Card hover |
| `border` | `#1E1D1D` | Card and divider lines |
| `text` | `#FFFFFF` | Headings, main text |
| `muted` | `#9B9A9A` | Body text, descriptions |
| `dim` | `#5A5A5A` | Dates, labels |
| `primary` | `#EA2845` | NestJS red: buttons, links, highlights |
| `primary-soft` | `#FF7B72` | Hover, small accents |

- **Font:** Manrope (same as nestjs.com).
- **Hero glow:** red-to-black radial gradient behind the hero, like the nestjs.com hero card.
- **Buttons:** primary = white pill with black text (nestjs style); secondary = outlined.

## Design direction (own look; reference sites are inspiration only)

- No terminal cards, `//` headings or `$ ls` blocks (too close to the reference portfolio)
- Floating pill navbar, white "Contact" pill
- Hero: big rounded red-to-black card, oversized 3-line headline, info row (location, education, languages)
- Section labels: small red uppercase text above a bold heading

## Animation (GSAP + ScrollTrigger)

- Hero: headline lines slide up from masks on load; card shrinks and content fades on scroll (scrub)
- Services: section pins on desktop, cards scroll sideways, red progress bar fills
- Services cards grow from 88% to full size as they slide in
- Experience: heading column pins; red timeline line fills on scroll; cards slide in, dots light up
- Whole page: Lenis smooth scrolling; nav links glide to sections
- Header: transparent over the hero, turns into a compact floating bar after scrolling
- Mobile: no pinning, cards fade up on enter
- Decorative animation respects `prefers-reduced-motion`; scroll-driven pins stay on
