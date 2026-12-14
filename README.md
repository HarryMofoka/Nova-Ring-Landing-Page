# Nova Ring — The Universal Key

A luxury smart-ring product landing page built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **GSAP ScrollTrigger**.

## Features
- **Cinematic Hero & Responsive Ecosystem Showcase:** Full-viewport video hero with poster/metadata preloading, desktop horizontal ScrollTrigger storytelling, and automatic mobile vertical stacking without scroll traps.
- **End-to-End Founders Batch Reservation Flow:** Interactive modal with Titanium finish and ring-size/sizing-kit selection backed by `POST /api/reservations` (rate-limited, honeypot-protected, optional `RESERVATION_WEBHOOK_URL`, and offline `localStorage` fallback).
- **Accessible & Motion-Aware:** `gsap.matchMedia()` honoring `prefers-reduced-motion: reduce`, keyboard-accessible mobile drawer, `:focus-visible` outlines, and dedicated `/privacy`, `/terms`, and `/contact` pages.
- **Production Hardened:** Open Graph / Twitter metadata, `robots.txt`, `sitemap.xml`, HTTP security headers + immutable `/media/*` caching, automated `node:test` suite, and GitHub Actions CI.

## Quick Start
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Scripts
- `npm run dev` — Start development server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript typecheck (`tsc --noEmit`)
- `npm test` — Run automated regression tests (`node --test tests/nova.test.mjs`)
- `npm run build` — Build production bundle

## Documentation
- [Architecture Guide](docs/ARCHITECTURE.md)
- [MIT License](LICENSE)
