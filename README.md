# sourabh.dev

Personal portfolio for Sourabh Singh — DevOps · MLOps · AI Engineer.
Built per `../DESIGN_SPEC.md` (the parent-directory file is the design contract).

## Stack

- Next.js 16 · App Router · TypeScript (strict)
- Tailwind CSS v4 (CSS-driven `@theme`)
- Motion (Framer Motion v12) — `motion/react` imports
- next/font/google — Inter + JetBrains Mono, self-hosted
- lucide-react — minimal icon usage
- Deploys to Vercel

No CMS, no DB, no external API calls. All content lives in `src/content/*.ts`.
"Live Ops" data on the hero is simulated client-side.

## Project structure

```
src/
  app/
    layout.tsx        Root layout, fonts, metadata, JSON-LD Person schema
    page.tsx          Single-page portfolio (renders all sections)
    globals.css       Tailwind import + design tokens (spec §1) + utilities
  components/
    layout/           Nav, Footer
    sections/         Hero, Marquee, Work, Metrics, Stack, Writing, Contact
    primitives/       LiveOpsCard, ProjectCard, Sparkline, CommitHeatmap
    interactive/      CustomCursor, CommandPalette, ConsoleEgg
    illustrations/    NucleusGraph, WaveCityDash, ScrapeLog, HomelabChart
  content/
    projects.ts       4 project objects (NUCLEUS, WaveCity, LinkedIn Tool, Homelab)
    stack.ts          3 categories of tools, each linking to official docs
    metrics.ts        4 metrics for the metrics bar (count-up animated)
    nav.ts            Nav links, socials, marquee items
  lib/
    motion.ts         Shared easing curves + reveal variants (spec §5)
    use-reduced-motion.ts
    use-on-screen.ts  IntersectionObserver hook for reveal-on-scroll
public/
  images/sourabh.png  Headshot
  resume.pdf          (placeholder — replace before launch)
```

## Why this layout

- Spec § overrides prompt — design tokens come from `DESIGN_SPEC.md` (4 projects,
  no SouraGG, no OMEN/Konami easter eggs, new metrics, marquee + metrics-bar
  sections added per spec).
- 3D galaxy hero (spec §6) is deferred to v2 — currently a static hero. Add
  Three.js + R3F when `hero_zoom_prompt.md` lands.
- Tailwind v4: tokens live in CSS via `@theme inline { … }` in `globals.css`.
  No `tailwind.config.ts` needed.

## Local dev

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # ESLint
```

## Deploy

Push to GitHub, import to Vercel, set the production branch to `main`.
Custom domain (`sourabh.dev`) is configured in Vercel → Project → Domains
once the domain is purchased.

## Reference material (parent directory, not deployed)

- `../DESIGN_SPEC.md` — the design contract
- `../sourabh.png` — original headshot (already copied to `public/images/`)
- `../_legacy/` — previous one-file `portfolio.html` + `tweaks-panel.jsx`
