# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary (Storefront):** Families and individual end consumers in mainland Ecuador (Quito, Guayaquil, Cuenca) buying fresh artisanal Galápagos fish for home consumption, ordering primarily from mobile phones (often arriving via shared links/WhatsApp).
- **Secondary (Admin):** Cooperative operators managing incoming landings (lots), air cargo flights (shipments), species pricing/discount tiers/seasons, per-flight orders, and effective-dated VAT rates.

## Product Purpose
Connect our Galápagos artisanal fishing cooperative directly to households in Quito, Guayaquil, and Cuenca so families can buy fresh catch (1–2 weeks at sea max) tied to real upcoming air cargo flights, with transparent per-kilogram pricing, volume discounts, and clear airport pickup windows. Success means customers immediately see the next open flight for their city, trust the freshness and pickup terms, build a valid kg cart with server-verified totals, and operators run daily landings/flights/orders smoothly from `/admin`.

## Positioning
Supply is landing- and flight-driven rather than fixed warehouse inventory: every available kilogram comes from an active artisanal landing (`Lot`) from the cooperative's own boats and ships on a scheduled air cargo flight (`Shipment`) that always departs even with low total weight.

## Operating Context
- **Destinations:** Strictly Quito (`UIO`), Guayaquil (`GYE`), and Cuenca (`CUE` — 1–2 extra stops). Entry is city-first; catalog scopes to that city's next orderable flight.
- **Pickup & Cold Chain:** Customer picks up cargo directly at the destination airport during the flight's pickup window (no airport storage; cold chain ends at airport handoff).
- **Pricing & Units:** Sold per kilogram with `.` as the sole decimal separator (`7.5 kg`, `$12.50`; `,` rejected). Prices stored in integer USD cents, weights in integer grams. Volume discounts select tiers by total order kg across species (`GLOBAL`, per-species `CUSTOM`, or `NONE`). Full upfront payment; ±2–3 lb (~±1.4 kg) natural weight variance is absorbed by the business with no post-weighing adjustment.
- **Time & Language:** Spanish UI (`lang="es"`), mainland Ecuador time (`America/Guayaquil`, UTC−5).
- **Current Scope of Redesign:** Both Storefront (`/`, `/[airport]`, `/[airport]/carrito`) and Admin Panel (`/admin/login`, `/admin`, `/admin/lots`, `/admin/shipments`, `/admin/species`, `/admin/orders`, `/admin/tax`).

## Capabilities and Constraints
- **Built & Live:** City selector, per-airport catalog with next flight card and seasonal/out-of-stock states, localStorage per-flight cart with server-authoritative pricing (`priceOrder` + `resolveVatRates`), password-protected Admin Panel (HMAC-signed HttpOnly session cookie) for lots, shipments, species/tiers/seasons, manual order status transitions, and append-only effective-dated VAT rates.
- **Not Built Yet (do not imply live):** Checkout / online payment gateway (Payphone vs Kushki undecided; `"Ir a pagar"` remains intentionally disabled), customer accounts, SRI electronic invoicing, notifications, pickup QR/code verification.
- **Open Product Decisions:** Accountant confirmation on whether fresh natural fish is 15% (`STANDARD`) or 0% (`ZERO_RATED`) VAT; payment gateway choice (Payphone vs Kushki).

## Brand Commitments
- Official brand name for now: **Pesca Artesanal Galápagos**.
- No logo, brand mark, or real product photography exists yet (photography will be added in a later phase). Do not fabricate testimonials, fake customer reviews, or unverified commercial claims.

## Evidence on Hand
- Working Next.js 16 + PostgreSQL 17 + Prisma 7 application with realistic relative-dated demo seed (`prisma/seed-demo.ts`: species such as albacora, brujo, langosta, dorado; open flights to UIO/GYE/CUE; active/out-of-season windows; demo orders).
- No real product or cooperative photography on disk yet.

## Product Principles
- **Flight-first honesty:** Every storefront decision revolves around a real upcoming flight, its cutoff deadline, and its airport pickup window.
- **Mobile-first clarity for families:** Key facts (city, cutoff, price/kg, available kg, volume tiers, pickup time) must be effortless to scan on a phone screen.
- **Server-authoritative pricing & decimal precision:** `.` decimals, transparent subtotal/discount/IVA breakdowns, zero ambiguity.
- **Operational speed in Admin:** Cooperative staff need fast, error-proof forms and dense scannable tables without decorative friction.

## Accessibility & Inclusion
- Semantic HTML landmarks, labelled controls, keyboard navigation, visible focus states, `lang="es"`, and **0 serious/critical axe-core violations** enforced by existing Playwright E2E suite (`e2e/`). All existing 431 unit tests and 65 E2E tests must keep passing.
