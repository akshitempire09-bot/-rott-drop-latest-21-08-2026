# ROTT DROP — Gen-Z Ecommerce Landing Page

## Original Problem Statement
Redesign the ROTT DROP website (Gen-Z ecommerce: clothes, accessories, decor). Focus on the first three sections (Hero, Products, About). Theme: premium but funky Gen-Z, using the logo color palette (black / electric purple #9333EA / white, graffiti drip aesthetic). Pure landing page — no backend, buttons visual only. Placeholder products with stock images.

## Architecture
- Vite + React 18 + TypeScript at /app ROOT (NOT /app/frontend — existing user codebase structure)
- Supervisor shim: /app/frontend/package.json runs `cd /app && yarn start` (vite on 0.0.0.0:3000)
- vite.config.ts: port 3000, allowedHosts true, hmr clientPort 443
- No backend, no database (intentional — backend supervisor process is FATAL, ignore)
- Fonts: Unbounded (display) + Outfit (body) + Syne, loaded in index.html
- Brand assets in /app/public/assets/: logo jpg, 3D mascot face png, leaning character png, hoodie & glasses product shots

## What's Implemented (June 2026)
- Navbar: glass on scroll, logo, 3 links, Shop CTA, mobile hamburger menu
- Hero: giant ROTT / DROP stacked chrome+purple type, floating 3D mascot face with magnet-hover, drop badge, 2 CTAs, rotating sticker badge, vertical side text
- Marquee: double tilted strips (solid purple + outlined) CSS-animated
- Products "The Drop 004": bento grid, 8 products, working client-side category filters (All/Clothes/Accessories/Decor), hover add-to-bag (visual only), brutalist cards
- About: manifesto split layout, stats, leaning mascot character in framed card
- Footer: giant outlined ROTT DROP, social links (visual), copyright
- Reused existing components: DotGrid (interactive bg, retuned purple), FadeIn, Magnet
- Global: noise overlay, purple scrollbar/selection, data-testids everywhere

## Testing
- iteration_1.json: 100% frontend pass (filters, scrolls, mobile 390px, 0 broken images, 0 console errors)

## Backlog / Next (P1/P2)
- P1: Cart drawer with localStorage
- P1: Drop countdown timer
- P2: Product detail modal / quick view
- P2: Email waitlist capture (needs backend or service)
- P2: Real product catalog + checkout (Stripe) if user wants live store
