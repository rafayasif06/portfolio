# Portfolio Site

Personal portfolio with an AI "Ask me about [owner]" chatbot powered by a fine-tuned small LLM.

## Architecture

```
frontend (React + Vite)  ->  ai-service (FastAPI)  ->  fine-tuned model (GGUF)
       :5173                      :8000
```

- **frontend/**: React 19 + TypeScript + Vite + Tailwind CSS v4. Animations use GSAP +
  ScrollTrigger (`src/lib/gsap.ts`) with Lenis smooth scrolling (`src/lib/smoothScroll.ts`). Design inspiration:
  https://motionsites.ai. In dev, Vite proxies `/api/*` to ai-service.
- **ai-service/**: FastAPI (Python 3.11, managed with `uv`). Only backend. Serves the chatbot and contact form under `/api`, with rate limiting. Loads a quantized
  GGUF model so it runs on CPU-only hosting.
- **training/**: Unsloth fine-tuning, run on Google Colab (GPU); this PC has no NVIDIA GPU, so
  Unsloth is not pip-installed locally. `training/unsloth/` is a git-ignored shallow clone of
  https://github.com/unslothai/unsloth for reference. Output is a GGUF model pushed to Hugging Face.

## Content

- **content/profile.md** is the single source of truth for every piece of site text and for the
  chatbot's training data. It is short point-form, ordered like the site. Only the four projects
  listed there appear on the site.
- **content/site-plan.md** defines the section order (Hero → Services → Experience → Projects →
  Workflow → Skills → Contact), the dark theme colors taken from nestjs.com, fonts and animation.
- Follow the accuracy rules at the end of profile.md: never invent projects, roles, metrics or
  completed features. Where a field says _to confirm_, ask the owner instead of guessing.
- Keep site text as short points, never long paragraphs.

## Working with the owner

- The owner has limited tokens: keep replies and tool use lean.
- Discuss before building; don't start a step until the owner says go.
- Explain new concepts (especially backend architecture) step by step and say why a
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

### ai-service
```
cd ai-service
uv sync
uv run ai-service  # http://127.0.0.1:8000 (reload on), health: GET /health
uv run pytest
uv run ruff check . && uv run ruff format .
```

## Conventions

- TypeScript strict mode in frontend.
- All ai-service API routes are prefixed `/api` (except `/health`).
- Python: type hints everywhere, ruff for lint and format, tests in `ai-service/tests/`.
- Use `uv add` / `uv add --dev` for Python deps, never pip directly.
- Secrets go in `.env` files (git-ignored); commit `.env.example` with placeholder values.
- Never commit model weights (`*.gguf`, `*.safetensors`).
- Animate only transform/opacity on scroll (filters and blurs caused stutter). Scroll-driven
  pins stay on with reduced motion; autonomous animations respect `prefers-reduced-motion`.
- Site text lives in `frontend/src/data/profile.ts`; keep it in sync with `content/profile.md`.

## Environment requirements

- Node.js 26 LTS (installed via winget) and npm 12. Vite 8 needs Node 20.19 or newer.
- Python 3.11 and `uv`.
- The project lives at `C:\Users\Lenovo\Desktop\portfolio`. Keep it at a short path: Windows long
  paths are disabled on this machine, and deep paths break Python packages with compiled modules.

## Status

All sections built: Header, Hero, Services, Experience, Projects, Workflow, Skills, Contact, Footer.
Next: chatbot (ai-service + training).

- frontend: builds and lints clean.
- Still to confirm: project descriptions/stack/role, job end dates.
- ai-service: `GET /health` returns `{"status":"ok"}`, test passes, ruff clean. Tests use `httpx2`
  (Starlette deprecated `httpx` for its TestClient).
