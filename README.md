# Dachdeckerei Brandlmeier — Next.js 14 App

Local-data, no-Sanity client website for **Dachdeckerei Brandlmeier GmbH**, Odelzhausen (Landkreis Dachau).

## Trade

`dachdecker` — Familienbetrieb in zweiter Generation, gegründet 1987.
Schwerpunkte: Dacheindeckung (Ziegel/Schiefer), Flachdach, Spenglerei, Velux, 24h-Notdienst.

## Stack

- Next.js 14 (App Router, server components default)
- React 18
- TypeScript (strict)
- Tailwind CSS 3.4 + design-token CSS variables
- framer-motion (only in client sections that need it)
- Satoshi via Fontshare (NO Inter — anti-AI rule)

## Custom Sections (Phase 2 work)

The 8 custom sections referenced from `src/app/page.tsx` are stubbed in `src/components/sections/`. Each is replaced by a parallel section-builder agent during Phase 2:

1. `TrustBar` (already implemented — small custom bar)
2. `CinematicHero` — full-bleed Bauernhof background, Ken-Burns + parallax
3. `WerkstattServices` — editorial vertical inventory of 8 services
4. `EditorialPortfolio` — asymmetric magazine grid, 6 projects
5. `CraftStoryAbout` — photo-collage + animated 1987 year-counter
6. `VoicesTestimonials` — featured quote + asymmetric secondary cards
7. `LandkreisMap` — dark anthracite background break + service-area pills
8. `DirectContact` — split with editorial form + desaturated Google Map
9. `EmergencyStickyBar` — terrakotta sticky bottom bar (mobile + desktop after 50% scroll)

Prop signatures live in `src/components/sections/_interfaces.ts` — section authors must conform.

## Design Rationale

See `agent/.agent-output/brandlmeier-dachdeckerei/styling-blueprint.json`:

- Primary `#2A2118` — warmer Anthrazit/Holz-Braun (NOT the AI 200–280 hue zone)
- Accent `#9B3A26` — Dachziegel-Terrakotta (only on hover-CTAs and accents)
- Warm cream neutrals (`#FAF7F2` → `#181410`)
- Tiny radii (2–4 px) signalisieren Handwerk, kein SaaS-Rounding
- Subtle shadows only

Anti-AI hard rules enforced (`agent/context/anti-ai-checklist.md`):
no Inter, no centered hero, no 3-col equal-width grids, no `hover:scale-105`,
no glassmorphism, no pill badges over headings, German copy throughout,
Impressum + Datenschutz mandatory in footer, real images only.

## Local Development

```bash
pnpm install        # done by orchestrator
pnpm dev            # http://localhost:3008
pnpm typecheck
pnpm build
```

## Content

All copy lives in `src/data/site-data.ts` — typed object derived from
`agent/.agent-output/brandlmeier-dachdeckerei/content-blueprint.json`.
No CMS, no client-side fetches.

## Deployment

Standard Vercel deploy works out of the box. No env vars required for Phase 1.
Add your favicon to `public/favicon.ico` before going live.
