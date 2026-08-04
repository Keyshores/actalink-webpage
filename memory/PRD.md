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

## Iteration 2 (2026-07-31) — Revolut-style redesign
- Switched fonts to Plus Jakarta Sans (headings) + Manrope (body); removed Playfair/italics for a clean, clear look. Reduced grain.
- Removed hero overline "Stablecoin payment infrastructure".
- Hero screenshot replaced with auto-rotating CheckoutWidget (5 steps: choose plan → pay by card → connect wallet → wallet connected & email → processing) using real product screenshots + clickable stepper.
- Header now has two CTAs: "Launch Actapay" (Merchants & Fintech, #) and "Launch Bexo" (Consumer → bexowallet.com).
- Products restructured into two clearly-labelled segments: "For Merchants" (4 solutions) + "For Fintechs" (1 solution: Payment Links API) with docs/contact CTAs.
- Split Networks & Developers into separate sections. New Developers section (#developers) with code sample + CTA to docs.acta.link.
- Nav: Products, Pricing, Compare, Networks, Developers. New assets: step1-5 webp in src/assets.

## Iteration 3 (2026-07-31)
- Theme recolored from orange to indigo #5451df (hover #4640c4); HSL accent/ring updated.
- Added Blog to header nav + new Blog section (#blog) with 3 sample posts.
- Products converted to shadcn Tabs: For Merchants (4), For Fintechs (1 API), For Consumers (Bexo — Banking On-Chain, self-custody) with Launch Bexo CTA. Heading now "One network. Every payment."
- Checkout widget step duration set to 10s each.
- Header CTAs now show logos: Bexo logo (Consumer) + Actalink logo (Merchants & Fintech).
- Launch Actalink URL set to https://app.acta.link (ASSUMPTION — confirm real app URL). New assets: bexo-logo.png.

## Iteration 4 (2026-07-31)
- Rebuilt CheckoutWidget as fully code-rendered screens (no static images): indigo #5451df theme, actalink logo in each screen header, centered "actalink · Terms · Service" footer. 5 steps, 6s each.
- Redesigned Products into an editorial layout (influence from user reference): "Products" title + tab nav (Merchants/Fintech/Consumers), giant segment display labels, numbered editorial list for Merchants with colored status text, 2-col bullet lists + text-link CTAs (Contact for Access / Read the Docs / Sign Up Now) for Fintech & Consumers (Bexo Banking On-Chain).
- Launch Actalink still → https://app.acta.link (awaiting confirmation).

## Iteration 5 (2026-07-31)
- Checkout widget fully rebuilt as code-rendered, high-fidelity 2-column checkout (ACME Group + payment panel) matching the real layout — 100% indigo #5451df (no orange), actalink logo in screen header, centered "actalink · Terms · Service" footer. 5 steps, 6s each.
- Added reusable SectionHeader (bold title + full-width divider) applied to Pricing, Compare, Networks, Developers (dark variant), Blog — matching the Products header style.
- Footer: removed giant actalink wordmark; added About Us / Terms / Privacy legal nav + real social handles (x.com/actalinkhq, linkedin/actalink, youtube/@actalink).
- Added react-router routes: /about-us, /terms, /privacy rendered via LegalPage from legalContent.js (content sourced from acta.link). Header logo now routes home.

## Iteration 6 (2026-08-01)
- Added Blog listing page (/blogs): featured post + 3-col grid, sourced from acta.link/blogs (5 posts in blogPosts.js).
- Added Blog detail page (/blogs/:slug): full article (featured post has complete verbatim content), meta, "more articles". Routes added; home Blog teaser + nav "Blog" now link to /blogs.
- Networks section now uses real chain logos (Ethereum/Base/Polygon/Arbitrum/BNB/Optimism) from Trust Wallet assets, stored in src/assets/chains/.

## Iteration 7 (2026-08-04) — App login + dashboard (design/prototype, no backend)
- /login: matches actalink webpage (indigo diagonal, "a" mark, "Start using Actalink"). Role tabs: Merchant | Fintech / Enterprise (combined per recommendation). Email+OTP (mocked, any 6 digits) and Google (mocked) entry.
- Merchant → /app dashboard. Fintech/Enterprise → "Account request submitted" modal (Schedule a call → calendar, hello@acta.link) + a "demo: approved dashboard" link → /app/fintech.
- Dashboard replicates merchant screenshot: sidebar (Home, Merchant, Payments, Developers, Settings, Workspace switcher, Support, Log out), Payment Links table with sample data, tabs, search, Active filter, Create new.
- Marketing Header/Footer hidden on /login and /app routes. "Launch Actalink" now → /login. All indigo, front-end only (no backend, per user).
