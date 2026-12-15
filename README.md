# Alis Aesthetics Center — Web Platform

Professional booking, checkout landings, gift cards, and admin dashboard for **Alis Aesthetics Center** (Tampa, FL).

## Documentation

- [REQUIREMENTS.md](./REQUIREMENTS.md) — functional specification
- [ARCHITECTURE.md](./ARCHITECTURE.md) — system design
- [TASKS.md](./TASKS.md) — phased implementation checklist

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide, React Router |
| Backend | Laravel 13, Sanctum, REST `/api/v1` |
| Database | MySQL 8 (recommended) |
| E2E | Playwright (`e2e/`) |

## Prerequisites

- PHP 8.3+ with extensions: **pdo_mysql** (required), openssl, mbstring
- Node.js 20+
- MySQL 8 **or** Docker Desktop (for `docker compose`)

> **Business Plan PDF:** Place `docs/Alis-Business-Plan-V0.5.pdf` in the repo and replace `frontend/public/logo.svg` with the extracted official logo (do not alter the mark).

## Database setup

### Option A — Docker (recommended)

```powershell
docker compose up -d
```

Update `backend/.env`:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3307
DB_DATABASE=alis_aesthetics
DB_USERNAME=alis
DB_PASSWORD=alis_secret
```

### Option B — Local MySQL (XAMPP, WAMP, etc.)

Create database `alis_aesthetics` and set `DB_*` in `backend/.env`.

### Migrate & seed

```powershell
cd backend
php ../composer.phar migrate --seed
```

Default admin (change immediately after first login):

- Email: `admin@alisaestheticscenter.com`
- Password: `ChangeMe123!`

## Run locally

Terminal 1 — API:

```powershell
cd backend
php artisan serve --port=8000
```

Terminal 2 — Frontend:

```powershell
cd frontend
npm install
npm run dev
```

- Site: http://localhost:5173
- API: http://localhost:8000/api/v1/business

## Playwright

```powershell
cd e2e
npm install
npx playwright install
npm test
```

Reports: `e2e/playwright-report/`

## Checkout landings

Campaign URLs (Meta / Instagram):

- `/checkout/euro-facial`
- `/checkout/deep-cleansing`
- `/checkout/detox-facial`
- `/checkout/dermaplaning`
- `/checkout/brazilian-wax`
- `/checkout/gift-card`

Append UTM query params; they are stored on appointments.

## Policies & compliance

- Transfer payments (Zelle / Cash App) stay **pending** until admin verification.
- Cavitation, Endermotherapy, Microneedling are seeded **inactive**.
- Promotions, testimonials, and corporate package promo pricing remain unpublished until owner approval.

## No deploy without authorization

Do not commit secrets, push, or deploy to production unless explicitly requested by the owner.