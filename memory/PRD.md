# Actalink Landing Page — PRD

## Original Problem Statement
Build a Tailwind + Vite (React) landing page for Actalink (originally Actapay) — a software layer that enables merchants to accept payments in stablecoins. The site must be **Awwwards-worthy**, kinetic, with a signature on-load moment, Framer Motion scroll reveals, Lenis smooth scrolling, and an **indigo** (#5451df) theme. Include a mocked frontend flow for App Login → OTP → Merchant Dashboard, plus a blog and a legal/company hub.

## Persona & Users
- **Merchants** — accept stablecoin payments (Payment Links, Checkout, Subscriptions).
- **Fintechs / Enterprises** — request access to embed Actalink APIs.
- **Consumers** — Bexo self-custody wallet users.
- **Developers** — read docs, blog, sample code.

## Core Requirements (delivered)
- Hero, marquee, tabbed Products (Merchants / Fintechs / Consumers), Compare, Pricing, Networks, Developers, Blog listing + detail, Footer with CTA.
- Interactive code-rendered Checkout Widget carousel in Hero (indigo theme, no baked-in orange).
- Live network logos (Ethereum, Base, Polygon, BNB, Arbitrum).
- Rebranded Actapay → **Actalink** with new logo + favicon.
- Mocked App Login (Merchant vs Fintech), OTP with resend timer + inline errors + success toast, Merchant Dashboard.
- Legal hub: `/company` landing + individual `/about-us`, `/terms`, `/privacy` pages with **sticky left TOC + scrollspy** rendering the FULL content of the three official Actalink documents (About Us, Terms, Privacy).
- Dashboard skeleton loaders + search + empty state.

## Tech Stack
- **Frontend**: React (CRA), Tailwind CSS, Framer Motion, Lenis smooth scroll, React Router, shadcn/ui, Lucide icons.
- **Backend**: FastAPI + MongoDB scaffolding present but not yet wired to login/OTP (currently frontend mock).

## Changelog
- **2026-08-07** — Populated `legalContent.js` with the FULL content of the official Actalink About Us, Terms Draft, and Privacy Draft `.docx` documents (25 Terms sections + 21 Privacy sections). Added `### `-prefix sub-heading rendering in `LegalPage.Body`. Wired `/company` route to the CompanyPage hub and added a "Company" link to the footer. Added success toast to OTP verify flow (900ms before dashboard). Rebuilt MerchantDashboard with skeleton loaders (5 rows, 900ms), search filter, and a friendly empty state.

## Prioritized Backlog
- **P1** — Wire login/OTP + Dashboard to real backend APIs (currently a MOCKED frontend flow).
- **P2** — Team/office photo on About page for warmth.
- **P2** — Hero images per blog article + Open Graph social share image.
- **P2** — Additional dashboard tabs (Products, Invoices, Checkouts) beyond Payment Links.
- **P2** — Refactor: split `data.js` into per-section data files if it grows.

## Key Files
- `/app/frontend/src/App.js` — Routes.
- `/app/frontend/src/components/site/` — Landing sections.
- `/app/frontend/src/components/pages/CompanyPage.jsx` — `/company` hub.
- `/app/frontend/src/components/pages/LegalPage.jsx` — Sticky-TOC legal template.
- `/app/frontend/src/components/pages/legalContent.js` — Full official About/Terms/Privacy content.
- `/app/frontend/src/components/app/LoginPage.jsx` — Mocked auth + OTP + success toast.
- `/app/frontend/src/components/app/MerchantDashboard.jsx` — Skeleton + empty state.

## Testing Status
- Screenshot verified: `/terms`, `/privacy`, `/company`, `/app` (loaded + skeleton + empty state) all rendering correctly with indigo #5451df theme.
- No backend calls involved for this iteration.
