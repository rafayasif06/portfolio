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
| 6 | Skills | `#skills` | 6 boxes of tags (one shared tag style, `Tag.tsx`) |
| 7 | Contact | `#contact` | Email, LinkedIn and GitHub buttons |

- **Navbar:** sticky, logo left, section links right, matching the order above.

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
| `dim` | `#858181` | Dates, labels |
| `primary` | `#EA2845` | NestJS red: buttons, links, highlights |
| `primary-soft` | `#FF7B72` | Hover, small accents |

- **Font:** Manrope (same as nestjs.com).
- **Hero background:** near-black card with slowly flowing red light (WebGL) and fine grain, like nestjs.com; a glow follows the mouse.
  A faint version runs behind the whole page, and cards are slightly see-through so it shows in them.
- **Buttons:** primary = white pill with black text (nestjs style); secondary = outlined.

## Design direction (own look; reference sites are inspiration only)

- No terminal cards, `//` headings or `$ ls` blocks (too close to the reference portfolio)
- Floating pill navbar, white "Contact" pill. Phone menu: large links in a card, a tap anywhere closes it
- Logo: the text "Rafay." only. Favicon: red tile with a white "R" whose bowl is a `>` code bracket (`public/favicon.svg`)
- Hero: big rounded dark card, large name on 2 lines, smaller role under it, dark black-and-white portrait
  (`content/rafay.jpeg`) in a glass frame on the right (desktop only), info row (location, education, languages)
- Section labels: small red uppercase text above a bold heading

## Animation (GSAP + ScrollTrigger)

- Hero: headline lines slide up from masks on load; card shrinks and content fades on scroll (scrub)
- Services: big list of names on the left, photo + details on the right. Hovering a name crossfades to its photo (no pin)
- Services on phones/tablets: the same list, a tap opens a row's photo and details; only one row is open at a time
- Service photos (Unsplash licence, free to use, made black and white), `unsplash.com/photos/<id>`:
  frontend `3JTi3cg1s0Y`, full-stack `rMyel7micAg`, web scraping `g5_rxRjvKmg`, AI automation `ieic5Tq8YMk`
- Experience: heading column pins; red timeline line fills on scroll; cards slide in, dots light up
- Whole page: Lenis smooth scrolling; nav links glide to sections
- Header: transparent over the hero, turns into a compact floating bar after scrolling
- Phones: Experience has no timeline or tags, Workflow is a compact numbered list; nothing slides in sideways
  (it made the page wider than the screen)
- Mobile: no GSAP pinning, cards fade up on enter; project cards are shorter and stack under the header
- Decorative animation respects `prefers-reduced-motion`; scroll-driven pins stay on
