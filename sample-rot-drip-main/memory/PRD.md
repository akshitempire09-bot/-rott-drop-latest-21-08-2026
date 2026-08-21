# ROTT DROP — Gen-Z E-commerce Landing Page

## Original Problem Statement
User had a partially-built site (hero, products, about) for "ROTT DROP" — a Gen-Z e-commerce brand (clothes, accessories, decorative items). Asked to enhance it to look premium, funky, addictive for Gen-Z, using the logo's color palette (purple #A855F7 / white / black graffiti-drip style).

## User Choices (June 2026)
- Rebrand leftover portfolio template sections (Services/Projects) into e-commerce sections
- Free rein redesign
- Go all out on Gen-Z addictive interactions
- Refresh product imagery

## Architecture
- Pure frontend: Vite + React 18 + TypeScript + Tailwind + framer-motion + lenis + sonner, located at **/app root** (NOT /app/frontend)
- /app/frontend/package.json is only a supervisor proxy: `start` -> `cd /app && yarn dev --host 0.0.0.0 --port 3000`
- vite.config.ts: host 0.0.0.0, port 3000, allowedHosts: true
- NO backend, NO database. All commerce actions (cart, email signup) are MOCKED with sonner toasts.
- Brand assets in /app/public/assets (logo, mascot face, leaning character, product PNGs)

## Implemented (2026-06)
- Global: Lenis smooth scroll, custom cursor (dot+ring, grows on hover), film grain overlay, purple selection state, styled scrollbar, DotGrid interactive background, sonner toasts, kinetic marquee ribbons between sections
- Navbar: sticky glass, logo, links, Cart button (toast), mobile fullscreen menu
- Hero: "WEAR THE CHAOS" giant type, mascot with magnet effect + spinning circular badge, live next-drop countdown (next Friday 8pm), giant outline marquee background
- Trending (#drops): 2 auto-scrolling product marquee rows (pause on hover), 14 products, hover reveals Add-to-cart (toast), badges HOT/LOW STOCK/SOLD OUT (disabled)
- About (#about): "Not a store. A subculture.", stats grid, floating leaning character, graffiti texture blend
- Categories (#categories): bento grid (Streetwear/Accessories/Figures & Decor/Tech Gear), formerly Services
- Feed (#feed): framer-motion sticky-stack community lookbook cards, formerly Projects
- Footer: email signup (validated, toasts), giant outline wordmark, socials
- Testing: iteration_1.json — 100% pass, 0 console errors, 0 broken images

## Backlog / Next (P1/P2)
- P1: Product detail modal / quick view
- P1: Real cart state (count, drawer)
- P2: Category filtering of product marquee
- P2: Backend (products API, checkout via Stripe), auth
- Note from testing agent: duplicated marquee cards share testids (uniqueness not required currently)
