# Actapay Landing Page — PRD

## Problem Statement
Build a Tailwind + React landing page for Actapay — software enabling merchants to accept payments in stablecoins. Section order: Products → Pricing → Compare → Networks & Developers. Reference: getactapay.com. Use Actapay wordmark logo. Header CTA "Launch App"; Hero CTAs "Launch Actapay" + "Watch Demo"; Contact CTA → Google Calendar (https://calendar.app.google/NvQrVE19iJybn93J8).

## Art Direction
Editorial Fintech / Swiss Brutalist. Light off-white base (#F9F9F8), coral accent (#FF5A36), Playfair Display headings + Manrope body + JetBrains Mono tags. Framer-motion reveals + Lenis smooth scroll.

## Implemented (2026-07-28) — MVP complete
- Sticky glass Header (logo, nav, Launch App) + mobile menu
- Kinetic Hero: masked line-by-line reveal, dual CTAs, parallax checkout screenshot, floating stat chips, Watch Demo dialog (shadcn) with calendar link
- Editorial dark marquee
- Products: 4 merchant products as numbered chapters w/ status badges (Live / Coming soon / Coming Q4 2026 x2)
- Fintech Platform: dark section, code card, feature grid, contact-for-SDK CTA
- Compare: comparison table (Actapay vs card gateways vs generic crypto)
- Pricing: bento (Free access + 5 fee tiers + Fintech SDK contact)
- Networks & Developers: 6 chains grid + stats (Realtime, 99.99%, 6+)
- Footer: big CTA, socials (X/LinkedIn/YouTube), giant outline wordmark, calendar contact

## Architecture
- Static marketing SPA. No backend/DB used. All content in /app/frontend/src/components/site/data.js
- Assets: /app/frontend/src/assets/{actapay-logo.webp, checkout-screenshot.webp}
- Libs added: lenis (smooth scroll). framer-motion already present.

## Backlog / Next
- P1: Real "Launch App" URL (currently '#')
- P1: Embed real demo video in Watch Demo modal
- P2: FAQ / testimonials / logos strip
- P2: Blog / docs pages, SEO meta + OG images
