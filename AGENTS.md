# Portfolio Site

Personal portfolio. Frontend only: a static site with no backend and no chatbot (both were dropped).

## Architecture

- **frontend/**: React 19 + TypeScript + Vite + Tailwind CSS v4. Animations use GSAP +
  ScrollTrigger (`src/lib/gsap.ts`) with Lenis smooth scrolling (`src/lib/smoothScroll.ts`). Design inspiration:
  https://motionsites.ai.

## Content

- **content/profile.md** is the single source of truth for every piece of site text.
  It is short point-form, ordered like the site. Only the four projects
  listed there appear on the site.
- **content/site-plan.md** defines the section order (Hero → Services → Experience → Projects →
  Workflow → Skills → Contact), the dark theme colors taken from nestjs.com, fonts and animation.
- Follow the accuracy rules at the end of profile.md: never invent projects, roles, metrics or
  completed features. Where a field says _to confirm_, ask the owner instead of guessing.
- Keep site text as short points, never long paragraphs.

## Working with the owner

- The owner has limited tokens: keep replies and tool use lean.
- Discuss before building; don't start a step until the owner says go.
- Explain new concepts step by step and say why a
  solution works, not just what the code is.
- Preserve existing behavior unless a redesign is requested.
- Don't run `git add`, `commit` or `push` unless asked.

## Commands

### frontend
```
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build
npm run lint       # oxlint
```

## Conventions

- TypeScript strict mode in frontend.
- Secrets go in `.env` files (git-ignored); commit `.env.example` with placeholder values.
- Animate only transform/opacity on scroll (filters and blurs caused stutter). Scroll-driven
  pins stay on with reduced motion; autonomous animations respect `prefers-reduced-motion`.
- Projects card stacking uses Framer Motion (`motion/react`) + CSS sticky; everything else uses GSAP.
  Space sticky cards with separate gap elements, never margins (margins release them early).
- Lenis already smooths scrolling: keep GSAP `scrub` under ~1 and don't use `snap` (it fights the user).
- Hero background is a WebGL shader (`GradientFlow.tsx`). It has no flashes, so with reduced motion it
  keeps drifting, only slower. The owner rejected a lightning effect.
- Site text lives in `frontend/src/data/profile.ts`; keep it in sync with `content/profile.md`.

## Environment requirements

- Node.js 26 LTS (installed via winget) and npm 12. Vite 8 needs Node 20.19 or newer.
- The project lives at `C:\Users\Lenovo\Desktop\portfolio`.

## Status

All sections built: Header, Hero, Services, Experience, Projects, Workflow, Skills, Contact, Footer.

- frontend: builds and lints clean.
- Still to confirm: project descriptions/stack/role, job end dates.
