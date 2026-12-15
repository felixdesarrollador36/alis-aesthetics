# Alis Aesthetics Center — Functional Requirements

**Version:** 0.1 (derived from Business Plan V0.5 brief + product specification)  
**Status:** Greenfield — workspace had no prior codebase; Business Plan PDF was not present in the workspace at analysis time. Commercial copy, testimonials, schedules, and promotions marked **pending owner approval** must not be invented.

## 1. Business context

| Field | Value |
|-------|-------|
| Legal / brand name | Alis Aesthetics Center |
| Owner | Alissa Aquino |
| Tagline | Your Best Version Starts Here |
| Address | 1018 W Hillsborough Ave, Tampa, FL 33603, USA |
| Location note | Inside Hair Bar Experts |
| Phone / WhatsApp | +1 813-260-6055 |
| Email | Alisaestheticscenter@gmail.com |
| Instagram | @alisaestheticscenter |
| Facebook | Alis Aesthetics Center |
| Currency | USD |
| Timezone | America/New_York |
| Languages | English (en), Spanish (es) |

**Goals:** attract new clients, increase online bookings, retain existing clients, simplify business administration.

## 2. Non-goals / constraints

- No deployment to production, commits, or push without explicit owner authorization.
- Do not publish internal business-plan financials, private documents, or guaranteed aesthetic/medical outcomes.
- Do not auto-confirm payments based solely on uploaded transfer receipts.
- Deposit and cancellation policies remain **configurable / unpublished** until owner approval.
- Services Cavitation, Endermotherapy, Microneedling: **inactive** until regulatory/professional requirements are confirmed.
- Testimonials, business hours, and promotional prices: only after verification in Business Plan or owner sign-off.

## 3. Technology

| Layer | Stack |
|-------|--------|
| Public site & admin UI | React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons, React Router, Axios, React Hook Form, Zod |
| API | PHP 8.3+, Laravel 11, REST JSON (`/api/v1`) |
| Data | MySQL 8 (`utf8mb4`) |
| E2E | Playwright (TypeScript) |
| Integrations (optional) | Stripe, Square, Meta Pixel, GA4, authorized WhatsApp API |

## 4. Visual identity

- **Colors:** Metallic gold `#C6A15B`, cream `#F5EBDD`, ivory `#FFFCF7`, beige `#D8C0A5`, dark brown `#302720`
- **Fonts:** Playfair Display (headings), Montserrat (body)
- **Logo:** Original asset from Business Plan — replace `frontend/public/logo.png` when extracted; do not alter brand mark.
- **UX:** Luxury spa aesthetic — generous spacing, rounded cards, subtle motion, gold gradients, shimmer CTAs; avoid clutter.

## 5. Public website

### 5.1 Global header

Logo, navigation (Home, Services, Promotions, About, Gift Cards, Contact), language switcher (en/es), primary CTA **Book Now**.

### 5.2 Home sections

1. Hero — tagline, subtitle (from spec), hero image, CTAs (Book / Explore Services)
2. Service categories — Facial, Body, Waxing & Brow, Complementary (image, blurb, CTA)
3. About — Alissa Aquino; professional background **from Business Plan only** (placeholder until PDF provided); values: Hygiene, Empathy, Transparency, Personalized care, Wellness, Trust
4. Featured treatments (from active catalog)
5. Promotions (admin-published only)
6. Treatment packages (configurable)
7. Gift cards CTA
8. Gallery (admin-managed)
9. Testimonials (**verified / approved only**)
10. FAQ (admin-managed)
11. Map embed + contact block
12. Business hours (**admin-configured**, not hardcoded)
13. Social links
14. Floating WhatsApp button

### 5.3 Service catalog

Initial seed services (pending admin approval for public marketing copy beyond names/prices/durations):

| Service | Price | Duration |
|---------|------:|---------:|
| Euro Facial | $70 | 50 min |
| Deep Cleansing Facial | $110 | 80 min |
| Detox Facial | $120 | 80 min |
| Anti-Ageing Facial | $120 | 80 min |
| Acne-Prone Skin Facial | $135 | 80 min |
| Rosacea-Calming Facial | $90 | 80 min |
| Microdermabrasion Facial | $150 | 80 min |
| Radiofrequency Facial | $95 | 80 min |
| Dermaplaning Facial | $110 | 80 min |
| Chemical Peel | $110 | 50 min |
| Back Acne Treatment | $150 | 90 min |
| Vajacial | $95 | 60 min |
| Brazilian Wax | $75 | 60 min |

**Per-service fields:** name, description, images, cosmetic benefits, regular price, promo price, duration, category, contraindications, recommendations, availability, active flag.

### 5.4 Checkout landing pages (`/checkout/:slug`)

Per treatment (and gift card): hero image, service details, benefits, duration, pricing/discount, specialist block, approved testimonials, FAQ, booking form, order summary, payment methods, confirm CTA. Optimized for Meta/IG campaigns (OG tags, UTM persistence).

Reference UX: [Latinas Together CalculaKit checkout](https://web.latinastogether.com/checkout/calculakit) — single-column persuasion + sticky order summary + upsells optional + discount code.

### 5.5 SEO

Local targeting: facial treatments Tampa, skincare Tampa, esthetician Tampa, etc. Sitemap, robots.txt, meta/OG, JSON-LD `LocalBusiness` + `Service`.

## 6. Booking system

**Flow:** select service → date → available slots (respect duration + buffer) → client details → review → payment method → confirm → notifications.

**Rules:**

- No overlapping appointments; respect business hours, holidays, vacations, manual blocks.
- Slot generation uses service duration + configurable prep/cleanup buffer.
- Confirmations: email (+ WhatsApp when integrated and consented).

## 7. Payments

**Phase 1 (live):** Zelle, Cash App, Cash — upload proof; admin verifies before confirming payment status.

**Phase 2 (optional):** Stripe or Square card payments.

**Options:** pay in full, deposit (policy TBD), pay in person, coupons, discounts, refunds (admin workflow).

## 8. Gift cards & packages

Digital gift cards: purchase, recipient name, dedication, unique code, PDF generation, email delivery, validation, single redemption.

Corporate package: 5× Euro Facial (regular $350) — promotional price **admin-only, unpublished by default**.

Configurable 2-session and 6-session facial packages.

## 9. Admin panel (`/admin`)

Roles: super admin, staff (extensible).

| Module | Capabilities |
|--------|----------------|
| Dashboard | Revenue (day/week/month), appointment funnel, clients, top services, campaign UTM performance |
| Appointments | Calendar views, CRUD, attendance, blocks, payment recording |
| Clients | Profile, history, preferences, consents, care notes (PII protected) |
| Services | CRUD, categories, promotions, media |
| Finance | Income/expense, COGS, reports, export Excel/PDF |
| Inventory | Products, stock, per-treatment consumption, alerts, suppliers |
| Landing builder | Edit checkout pages without code (content JSON) |
| Settings | Hours, holidays, payment methods, integrations, policies |

## 10. Marketing & compliance

- Meta Pixel, GA4, UTM capture on bookings/orders
- Appointment reminders, post-treatment follow-up, review requests — with marketing opt-out
- Privacy policy & consent capture for communications

## 11. Security

Authentication (Sanctum/JWT), RBAC, CSRF (web), input validation, audited admin actions, env-based secrets, backups strategy documented.

## 12. Testing (Playwright)

Navigation, i18n, catalog, slot availability, happy-path booking, duplicate prevention, forms, coupons, pricing, payment pending state, gift cards, admin auth, responsive layouts. HTML reports + screenshots.

## 13. Open items (owner / PDF)

1. Upload Business Plan V0.5 to `/docs/` for logo extraction and About copy
2. Approve service descriptions and public activation
3. Approve business hours, deposit/cancellation policies
4. Approve testimonials and promotional pricing
5. Confirm Stripe/Square and WhatsApp provider credentials