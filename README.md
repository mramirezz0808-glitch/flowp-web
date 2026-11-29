# Flowp web

Site for Flowp (creative agency in Lima): the home page (`index.html`, "Flowp Web v11") and the portfolio page (`portafolio/index.html`, "Portafolio Flowp"), both from Claude Design.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

- Stack: Vite + React 19 + TypeScript + Tailwind CSS v4 (brand tokens live in `src/index.css` under `@theme`).
- Copy, services, packages, FAQs and reels: `src/data/content.ts`.
- Portfolio videos and case studies: `src/data/portfolio.ts` (page in `src/portfolio/`, media in `public/assets/portafolio/`).
- Sections: `src/sections/`. Shared UI (logo, pill CTAs, overlay, icons): `src/components/ui/`.
- "Ver portafolio" links go to `/portafolio/` (`PORTFOLIO_URL` in `content.ts`; override with `VITE_PORTFOLIO_URL`).
- Placeholders to fill in: the reel "Objetivo/Solución" text in `content.ts`.
