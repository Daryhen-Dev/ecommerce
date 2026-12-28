# Pesca Artesanal Galápagos

Full-stack Next.js 16 ecommerce for fresh artisanal fish from a Galápagos fishing cooperative, sold per kilogram (`.` decimal standard) with pickup at destination airports in **Quito (`UIO`)**, **Guayaquil (`GYE`)**, and **Cuenca (`CUE`)**. Supply is landing- and flight-driven rather than warehouse inventory, with pure TDD domain rules and a full cooperative admin panel.

## Current state & roadmap

| Milestone | Status | PRs | Spec & evidence |
| --- | --- | --- | --- |
| **1. Platform foundation** (schema, pure domain rules: money, weight, volume pricing, VAT, seasons, flights, lots) | Merged on `main` | #1 – #3 | [`odd/tasks/platform-foundation.md`](odd/tasks/platform-foundation.md) |
| **2. Storefront** (fresh catch showcase, city catalog, per-flight localStorage cart, server-priced summary, E2E + axe) | Merged on `main` | #4 – #6 | [`odd/tasks/storefront.md`](odd/tasks/storefront.md) |
| **3. Admin panel** (shared-password auth, landings/lots, flights/shipments, species/tiers/seasons, per-flight orders) | Merged on `main` | #7 – #9 | [`odd/tasks/admin-panel.md`](odd/tasks/admin-panel.md) |
| **4. Editable IVA rates** (append-only effective-dated `STANDARD` / `ZERO_RATED` rates in `/admin/tax`) | Merged on `main` | #10 | [`odd/tasks/tax-rates.md`](odd/tasks/tax-rates.md) |
| **5. Visual redesign & traceability** (*Etiqueta Costera* design system, product-first Storefront, Admin Operate UI) | Active branch (`feat/design-redesign`) | Pending PR | [`PRODUCT.md`](PRODUCT.md) · [`DESIGN.md`](DESIGN.md) |
| **6. Checkout & payment gateway** (Payphone vs Kushki, atomic lot reservation, order lifecycle in domain) | Next up | — | Payment gateway & accountant VAT (15% vs 0%) pending confirmation |

## Quick path (run locally in 2 minutes)

Prerequisites: **Node 24**, **pnpm 10**, and **Docker Desktop** (for PostgreSQL 17 on host port `5433`).

1. Install dependencies and copy local environment variables:
   ```sh
   pnpm install
   cp .env.example .env
   ```
2. Start PostgreSQL 17:
   ```sh
   pnpm db:up
   ```
3. Apply migrations, base seed (airports, global tiers, VAT rates), and local demo data (relative-dated flights, lots, species, and sample orders):
   ```sh
   pnpm db:deploy
   pnpm db:seed
   pnpm db:seed:demo
   ```
4. Start the dev server:
   ```sh
   pnpm dev
   ```
5. Open the app:
   - **Storefront home:** <http://localhost:3000> (live fresh catch showcase + city selector)
   - **City catalog (example Quito):** <http://localhost:3000/uio>
   - **Cooperative admin panel:** <http://localhost:3000/admin> (use `ADMIN_PASSWORD` from `.env`, or click **Panel cooperativa** in the footer)

## App routes & user flows

### Storefront (customers)

| Route | Purpose | Entry file |
| --- | --- | --- |
| `/` | Fresh catch showcase with live prices/kg + Quito / Guayaquil / Cuenca selector | `src/app/page.tsx` |
| `/[airport]` | Selected city's next open flight strip + orderable species cards + add-to-cart | `src/app/[airport]/page.tsx` |
| `/[airport]/carrito` | Per-flight cart with server-authoritative totals (volume discount + IVA); payment button intentionally disabled until checkout ships | `src/app/[airport]/carrito/page.tsx` |

### Admin panel (cooperative staff)

| Route | Purpose | Entry file |
| --- | --- | --- |
| `/admin/login` | Shared-password login setting signed `HttpOnly` `admin_session` cookie | `src/app/admin/login/page.tsx` |
| `/admin` | Dashboard linking all 5 operational sections | `src/app/admin/(panel)/page.tsx` |
| `/admin/lots` · `/admin/lots/new` | Register incoming fish landings (lots) and close exhausted lots | `src/app/admin/(panel)/lots/page.tsx` |
| `/admin/shipments` · `/admin/shipments/new` | Schedule per-airport flights and order/pickup windows, or close flights | `src/app/admin/(panel)/shipments/page.tsx` |
| `/admin/species` · `/new` · `/[slug]` | Manage species prices/kg, minimums/steps, custom discount tiers, and seasons | `src/app/admin/(panel)/species/page.tsx` |
| `/admin/orders` | Inspect per-flight orders (locked lines/totals + pickup code) and mark paid/cancelled | `src/app/admin/(panel)/orders/page.tsx` |
| `/admin/tax` | View in-force & scheduled IVA rates and append new effective-dated rates | `src/app/admin/(panel)/tax/page.tsx` |

## Repository & architecture map

| Folder / file | Responsibility |
| --- | --- |
| `src/domain/` | **Pure TypeScript business rules** (zero framework/DB imports): `money.ts` (USD cents), `weight.ts` (grams, `.` decimals), `pricing.ts`, `tax.ts`, `season.ts`, `shipment.ts`, `lot.ts` |
| `src/server/` | Server-only Prisma queries & pure mappers: storefront catalog/cart quoting (`catalog.ts`, `cart.ts`, `cart-quote.ts`) and admin services (`admin-*.ts`) |
| `src/lib/` | Database client (`db.ts`), HMAC session auth (`admin-auth.ts`), formatting (`format.ts`), client cart logic (`cart.ts`), and pure admin form validators (`admin-*.ts`) |
| `src/app/` | Next.js 16 App Router pages, Server Actions, global tokens (`globals.css`), and root chrome (`layout.tsx`) |
| `src/components/` | Presentational & client UI components for Storefront (`FlightCard`, `SpeciesCard`, `cart/*`) and Admin (`admin/*`) |
| `src/middleware.ts` | Fast auth redirect gate for `/admin/**` (paired with server-side session checks in layout & every Server Action) |
| `prisma/` | PostgreSQL schema (`schema.prisma`), SQL migrations with CHECK constraints, base seed (`seed.ts`), and dev-only demo seed (`seed-demo.ts`) |
| `e2e/` | Playwright Chromium E2E specs (65 tests covering storefront, cart, keyboard journey, admin CRUD, 375px responsiveness, and `@axe-core/playwright` a11y) |
| `PRODUCT.md` & `DESIGN.md` | Confirmed product truth and the **Etiqueta Costera** design system tokens, typography, and component rules |
| `odd/tasks/` | Historical feature specifications, architectural decisions, commit logs, and verification evidence |

## Commands

```sh
pnpm dev            # start Next.js dev server on :3000
pnpm lint           # eslint .
pnpm typecheck      # tsc --noEmit
pnpm test           # vitest run (431 unit tests)
pnpm build          # production Next.js build
pnpm test:e2e       # playwright test (65 E2E + axe tests on :3100)
pnpm db:up          # start PostgreSQL 17 container (host port 5433)
pnpm db:down        # stop PostgreSQL container
pnpm db:migrate     # create/apply migrations (prisma migrate dev)
pnpm db:deploy      # apply existing migrations (prisma migrate deploy)
pnpm db:seed        # idempotent base seed (airports, global tiers, IVA)
pnpm db:seed:demo   # dev-only demo seed (refuses production / non-localhost DB)
pnpm db:studio      # open Prisma Studio
```

## Admin authentication & environment variables

The panel uses **one shared password** for the cooperative (real user accounts arrive with customer accounts). Logging in sets an HMAC-SHA256 signed `HttpOnly` cookie (`admin_session`, 12-hour TTL).

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string (`localhost:5433` via `docker-compose.yml`). |
| `ADMIN_PASSWORD` | yes | Password entered on `/admin/login`. |
| `AUTH_SECRET` | yes | Random secret signing `admin_session` (generate with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`). |

Missing `AUTH_SECRET` renders a configuration notice on `/admin`; missing `ADMIN_PASSWORD` rejects login attempts with the generic `"Contraseña incorrecta."` message.

## E2E tests

Playwright runs serially (`workers: 1`, Chromium) against a production build on port `3100` (`pnpm start --port 3100`), so it does not clash with `pnpm dev` on port `3000`.

```sh
pnpm exec playwright install chromium  # one-time browser install
pnpm db:seed && pnpm db:seed:demo      # ensure fresh relative-dated flights
pnpm test:e2e
```

Default E2E credentials (`admin-demo-password` / `admin-demo-secret`) are configured in `playwright.config.ts` and can be overridden via environment variables.
