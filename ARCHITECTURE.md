# Alis Aesthetics Center — System Architecture

## 1. Overview

Monorepo with a **React SPA** (public site + admin) and a **Laravel REST API**, backed by **MySQL 8**. Optional Docker Compose stack for local development. All times stored in UTC; presentation uses `America/New_York`.

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client (Browser)                          │
│  React SPA — marketing, /checkout/:slug, booking, /admin        │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS JSON /api/v1
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Laravel API (backend/)                        │
│  Sanctum auth · Validation · Policies · Queue (mail/reminders)  │
└────────────────────────────┬────────────────────────────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
          MySQL 8      Local/S3       Mail / WhatsApp
          (primary)    media          (future)
```

## 2. Repository layout

```
pagina web de alis/
├── REQUIREMENTS.md
├── ARCHITECTURE.md
├── TASKS.md
├── README.md
├── docker-compose.yml
├── database/                 # Reference SQL (optional); Laravel uses backend/database/
├── docs/                     # Business Plan PDF, OpenAPI, deploy guides
├── e2e/                      # Playwright tests
├── frontend/                 # Vite + React + TS
└── backend/                  # Laravel 13
```

## 3. Frontend modules

| Module | Routes | Responsibility |
|--------|--------|----------------|
| `core` | — | API client, env, i18n (en/es), analytics hooks |
| `ui` | — | Buttons, cards, inputs, layout, motion primitives |
| `marketing` | `/`, `/about`, `/contact`, … | Home sections, SEO, structured data |
| `catalog` | `/services`, `/services/:slug` | Categories and service detail |
| `checkout` | `/checkout/:slug` | Campaign landing + booking/payment wizard |
| `gift-cards` | `/gift-cards` | Purchase + redeem flow |
| `booking` | embedded in checkout | Slot picker, conflict prevention UX |
| `admin` | `/admin/*` | Dashboard, CRUD modules (JWT/Sanctum token) |

**State:** React Query or lightweight hooks + Axios; forms with React Hook Form + Zod.

**i18n:** JSON dictionaries `frontend/src/i18n/en.json`, `es.json`; language persisted in `localStorage` and sent as `Accept-Language`.

## 4. Backend layers

```
routes/api.php
  └── Controllers/Api/V1/*
        └── FormRequests (validation)
        └── Policies (authorization)
        └── Services/
              BookingSlotService      # availability, buffers, overlaps
              PricingService          # coupons, deposits, packages
              GiftCardService         # issue, PDF, redeem
              PaymentService          # pending verification workflow
              LandingPageResolver     # slug → JSON content
        └── Models/Eloquent
        └── Jobs/                     # reminders, email gift cards
```

**API versioning:** prefix `/api/v1`. Public read endpoints for catalog and availability; authenticated admin for mutations.

**Auth:** Laravel Sanctum — SPA token for admin users; rate limiting on login and booking creation.

## 5. Data model (core entities)

### Catalog
- `service_categories` — slug, name_en/es, sort, image
- `services` — category_id, slug, pricing, duration_minutes, buffer_minutes, flags (`is_active`, `requires_approval`, `is_published`)
- `service_translations` — description, benefits, contraindications, recommendations (en/es)

### Scheduling
- `business_hours` — weekday, open_at, close_at
- `schedule_closures` — date or range, reason
- `schedule_blocks` — manual blocks (admin)
- `appointments` — client_id, service_id, starts_at, ends_at, status, notes, utm_*

### Clients & users
- `users` — admin/staff (`role`)
- `clients` — first_name, last_name, email, phone, marketing_opt_in, locale

### Commerce
- `payments` — appointment_id | order_id, method, amount, status (`pending`, `verified`, `failed`, `refunded`)
- `payment_proofs` — file path, uploaded_at, reviewed_by
- `coupons` — code, type, value, dates, usage limits
- `orders` — gift card / package purchases
- `gift_cards` — code, balance, recipient, message, pdf_path, redeemed_at
- `packages` — session bundles (2, 6, corporate 5× Euro)

### Content
- `landing_pages` — slug, JSON `content` (builder), og_image, published
- `testimonials` — `is_verified`, `is_published`
- `faqs`, `gallery_items`, `promotions`

### Operations
- `inventory_products`, `inventory_transactions`
- `expenses`
- `audit_logs` — actor, action, payload
- `settings` — key/value (hours text, pixel IDs, policies draft)

## 6. Booking algorithm (`BookingSlotService`)

1. Load business hours for weekday; subtract closures/blocks.
2. Load existing appointments for date where status ∉ `cancelled`.
3. For candidate start `t`, define window `[t, t + duration + buffer)`.
4. Reject if outside hours or overlaps any appointment/block.
5. Return discrete slots (e.g. 15-minute grid).

Transactional create with row-level locking on overlapping checks to prevent double booking.

## 7. Payments workflow

| Method | Customer action | System state | Admin |
|--------|-----------------|--------------|-------|
| Zelle / Cash App | Upload screenshot + reference | `pending_verification` | Marks `verified` or `rejected` |
| Cash / in-person | Select pay at visit | `pay_at_venue` | Confirm on attendance |
| Card (future) | Stripe/Square checkout | webhook → `verified` | — |

Appointment **confirmed** only when business rules satisfied (e.g. deposit policy — disabled until configured).

## 8. Security

- CORS restricted to frontend origin in production
- CSRF not required for token API; Sanctum SPA cookie optional for same-domain deploy
- Mass assignment guarded; uploads scanned/type-limited
- PII encrypted at rest optional phase 2; minimum: access policies + audit log
- `.env` for secrets; never commit credentials

## 9. Integrations (feature flags in `settings`)

- `META_PIXEL_ID`, `GA4_MEASUREMENT_ID` injected in frontend
- UTM params stored on `appointments` / `orders`
- `STRIPE_*` / `SQUARE_*` disabled by default

## 10. Deployment topology (recommended)

- **App server:** PHP-FPM + Nginx serving `backend/public`
- **Static:** `frontend/dist` on CDN or same Nginx
- **DB:** Managed MySQL
- **Cron:** Laravel scheduler for reminders
- **Queue worker:** async mail/notifications

## 11. Testing strategy

- **Playwright (e2e/):** critical user journeys against `docker compose` stack
- **PHPUnit:** `BookingSlotService`, pricing, gift card redemption
- **Vitest:** UI unit tests for form validators (optional)

## 12. PDF / assets

Place Business Plan at `docs/Alis-Business-Plan-V0.5.pdf`. Extract logo to `frontend/public/logo.png`. Until then, UI shows text wordmark placeholder without altering final brand geometry.