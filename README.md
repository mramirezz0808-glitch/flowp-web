# Flowp web

One-page site for Flowp (creative agency in Lima). Implements "Flowp Web v11" from the Claude Design project.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

- Stack: Vite + React 19 + TypeScript + Tailwind CSS v4 (brand tokens live in `src/index.css` under `@theme`).
- Copy, services, packages, FAQs and reels: `src/data/content.ts`.
- Sections: `src/sections/`. Shared UI (logo, pill CTAs, overlay, icons): `src/components/ui/`.
- "Ver portafolio" links go to the Claude Design portfolio (`PORTFOLIO_URL` in `content.ts`; override with `VITE_PORTFOLIO_URL`).
- Placeholders to fill in: the reel "Objetivo/Solución" text in `content.ts` and the footer email in `Footer.tsx`.
