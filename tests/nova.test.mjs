import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("all media files live under URL-safe public/media and no /Assets/ paths remain", () => {
  for (const file of ["nova-ring-hero.mp4", "shot-1.png", "shot-2.png", "shot-3.png"]) {
    assert.ok(fs.existsSync(path.join(root, "public/media", file)), `Missing public/media/${file}`);
  }
  for (const comp of ["HeroSection.tsx", "EcosystemSection.tsx", "TechnicalSection.tsx"]) {
    const src = fs.readFileSync(path.join(root, "src/components", comp), "utf8");
    assert.doesNotMatch(src, /\/Assets\//);
  }
});

test("reservation API route, CTA modal, mobile navbar drawer, and footer routes exist", () => {
  const api = fs.readFileSync(path.join(root, "src/app/api/reservations/route.ts"), "utf8");
  const cta = fs.readFileSync(path.join(root, "src/components/CtaSection.tsx"), "utf8");
  const nav = fs.readFileSync(path.join(root, "src/components/Navbar.tsx"), "utf8");
  const footer = fs.readFileSync(path.join(root, "src/components/Footer.tsx"), "utf8");

  assert.match(api, /export async function POST/);
  assert.match(cta, /\/api\/reservations/);
  assert.match(nav, /aria-expanded/);
  assert.match(footer, /href="\/privacy"/);
  assert.match(footer, /href="\/terms"/);
  assert.match(footer, /href="\/contact"/);
  assert.ok(fs.existsSync(path.join(root, "src/app/privacy/page.tsx")));
  assert.ok(fs.existsSync(path.join(root, "src/app/terms/page.tsx")));
  assert.ok(fs.existsSync(path.join(root, "src/app/contact/page.tsx")));
});

test("TechnicalSection has no explicit any and respects prefers-reduced-motion", () => {
  const tech = fs.readFileSync(path.join(root, "src/components/TechnicalSection.tsx"), "utf8");
  const hero = fs.readFileSync(path.join(root, "src/components/HeroSection.tsx"), "utf8");
  assert.doesNotMatch(tech, /:\s*any/);
  assert.match(tech, /prefers-reduced-motion/);
  assert.match(hero, /prefers-reduced-motion/);
});

test("SEO metadata, robots.ts, sitemap.ts, and security headers are configured", () => {
  const layout = fs.readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");
  const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.match(layout, /openGraph/);
  assert.match(layout, /twitter/);
  assert.ok(fs.existsSync(path.join(root, "src/app/robots.ts")));
  assert.ok(fs.existsSync(path.join(root, "src/app/sitemap.ts")));
  assert.match(config, /Strict-Transport-Security/);
});
