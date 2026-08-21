# ROTT DROP — Gen-Z Ecommerce Landing Page

## Original Problem Statement
Build a landing page for "ROTT DROP", a Gen-Z ecommerce brand (clothes, accessories, decor). Focus on first three sections (Hero, Products, About). Premium but funky Gen-Z theme using the logo's color palette (black / vivid purple #9D00FF / white). Use advanced libraries; make it attractive, interactive and addictive.

## User Choices
- Build fresh from scratch
- Demo/placeholder products (will swap later)
- "Go all out" — 3D/parallax, marquees, cursor effects, glitch animations
- Follow-up: wanted MORE out-of-the-box creativity/addictive interactivity

## Architecture
- Frontend: Vite + React (JSX) at /app/frontend, port 3000 (`yarn start` = vite --host 0.0.0.0 --port 3000)
- Libraries: framer-motion, lenis (smooth scroll), gsap (installed, unused), lucide-react v1.28 (NOTE: brand icons removed — footer socials use inline SVGs)
- Backend: minimal FastAPI stub at /app/backend/server.py (/api/health) — landing page needs no backend
- Fonts: Unbounded (display), Outfit (body), Anton (accents)
- Logo asset: https://customer-assets-v7afamib.emergentagent.net/job_42829ae7-584b-4d23-a829-cf476c0c7ae5/artifacts/zzpbe17t_rott%20drop%20logo.jpg

## Implemented (June 2026)
### Session 1 — MVP
- Sticky navbar (logo, links, cart badge, SHOP DROPS CTA)
- Hero: glitch headline "WEAR THE ROT.", purple orbs, parallax image, spinning badge, stats
- CSS marquee strips (outline + filled) — react-fast-marquee removed (broken ESM interop with Vite 8)
- Products: 5 demo products, asymmetric bento grid, grayscale→color hover, purple glow
- About: editorial layout, parallax images, 3 value cards
- Footer: giant outline ROTTDROP, inline-SVG socials
- Custom cursor (dot + spring ring), noise overlay, Lenis smooth scroll

### Session 2 — "Out of the box" upgrade (all tested, 100% pass)
- Glitch boot-up Preloader (% counter, flickering logo)
- Live drop countdown timer with deciseconds (FOMO)
- ROT METER gamification: fills via scroll milestones (+7), card hover (+2 once/card), add-to-cart (+15), poking hero sticker (+10); at 100% unlocks secret modal with code ROTGOD-100 (copy button)
- Fake "just copped" social-proof toasts (every 11s, MOCKED demo data)
- Magnetic buttons (navbar + hero CTAs)
- 3D tilt product cards with moving shine
- Spray-paint canvas cursor trail (desktop only)
- Scramble-on-hover hero words, scroll-velocity skewed marquees
- Draggable hero logo sticker ("DRAG ME ✕ POKE ME")
- Fixed cart badge accumulation bug (AnimatePresence removed)

## Test Reports
- /app/test_reports/iteration_1.json (found cart bug — fixed)
- /app/test_reports/iteration_2.json (100% pass, no issues)

## Backlog / Next
- P1: Product detail modal / cart drawer with items list
- P1: Email capture ("join the cult" waitlist) — needs backend persistence
- P2: Real products via backend + MongoDB
- P2: Sound effects toggle, Konami-style easter eggs
- P2: Checkout/payments (Stripe) if user wants real commerce
