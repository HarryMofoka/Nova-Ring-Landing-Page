# Architecture — Nova Ring Landing Page

## Stack
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- **Motion:** GSAP + ScrollTrigger wrapped in `gsap.matchMedia()` for responsive layouts and `prefers-reduced-motion` support
- **Icons:** `lucide-react`

## Structure
- `src/app/page.tsx` — Main product showcase composing `Navbar`, `HeroSection`, `EcosystemSection`, `TechnicalSection`, `CtaSection`, and `Footer`
- `src/app/api/reservations/route.ts` — Rate-limited, honeypot-protected reservation endpoint with finish/size validation and optional `RESERVATION_WEBHOOK_URL` delivery
- `src/app/privacy/`, `src/app/terms/`, `src/app/contact/` — Legal & contact routes
- `src/app/robots.ts` & `src/app/sitemap.ts` — Dynamic SEO discovery routes
- `public/media/` — URL-safe product imagery (`shot-1.png`–`shot-3.png`) and hero video (`nova-ring-hero.mp4`)
- `tests/nova.test.mjs` — Automated regression tests using `node:test`
