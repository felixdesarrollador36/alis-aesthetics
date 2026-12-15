# Implementation plan — Alis Aesthetics Center

Legend: `[x]` done · `[~]` in progress · `[ ]` pending · `[—]` blocked on owner/PDF

## Phase 0 — Discovery
- [x] Confirm workspace state (greenfield)
- [—] Analyze Business Plan PDF + extract logo *(upload to `docs/`)*
- [x] Review checkout reference (Latinas Together)
- [x] REQUIREMENTS.md, ARCHITECTURE.md, TASKS.md

## Phase 1 — Foundation
- [x] Laravel `backend/` scaffold
- [x] React `frontend/` scaffold + design tokens
- [x] `docker-compose.yml` (MySQL, Adminer, mailpit)
- [x] README quick start

## Phase 2 — Database & domain
- [x] Migrations (catalog, scheduling, clients, payments, gift cards, content)
- [x] Seeders: categories, 13 services, disabled advanced services, admin user, default hours placeholder
- [x] Models + relationships
- [x] `BookingSlotService`, `PricingService` (+ gift card API MVP)
- [ ] Run migrations on host *(requires MySQL or Docker — not available in initial dev session)*

## Phase 3 — Public API (`/api/v1`)
- [x] `GET /business` — contact, social, settings
- [x] `GET /categories`, `GET /services`, `GET /services/{slug}`
- [x] `GET /availability?service=&date=`
- [x] `POST /appointments` — create pending appointment + payment intent
- [~] `POST /payments/{id}/proof` — admin upload implemented; public upload route pending
- [x] Gift cards: purchase, validate
- [x] `GET /landing-pages/{slug}`
- [x] Coupons: validate

## Phase 4 — Admin API
- [x] Sanctum login/logout
- [x] Dashboard metrics (MVP)
- [~] Appointments list/update (calendar UI pending)
- [~] Services list/update
- [x] Payment verification (patch)
- [ ] Landing page JSON editor API
- [ ] Inventory & finance

## Phase 5 — Frontend public
- [x] Layout: header, footer, WhatsApp FAB, language switch
- [x] Home (sections with approved placeholders)
- [x] Services catalog
- [x] Checkout pages + booking wizard / order summary
- [x] SEO: sitemap, robots, JSON-LD
- [ ] Meta Pixel + GA4 hooks (env-driven)

## Phase 6 — Admin UI
- [x] Login + dashboard shell
- [ ] Appointments calendar
- [ ] Services manager UI
- [ ] Payment proof review UI
- [ ] Landing builder
- [ ] Settings

## Phase 7 — Quality
- [~] Playwright smoke tests (`e2e/`)
- [ ] PHPUnit for booking overlap + gift card
- [ ] Responsive pass (mobile-first)
- [ ] Security review checklist

## Phase 8 — Owner acceptance (no deploy without approval)
- [ ] Replace logo from PDF
- [ ] Approve service copy + publish flags
- [ ] Approve hours, policies, promotions
- [ ] Configure Zelle/Cash App display instructions
- [ ] Staging URL review
- [ ] Production deploy (explicit sign-off)

## Module priority for first demo

1. Home + services list (visual)
2. One full checkout flow (Euro Facial) end-to-end with DB
3. Admin: confirm appointment + verify payment
4. Gift card purchase MVP
5. Remaining checkouts + Playwright