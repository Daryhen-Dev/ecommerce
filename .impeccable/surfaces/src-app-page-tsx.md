---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/[airport]/page.tsx","src/app/[airport]/carrito/page.tsx","src/app/admin/(panel)/page.tsx"]
---

# Surface Brief: Pesca Artesanal Galápagos (Storefront & Admin)

- **Scope:** Storefront (`/`, `/[airport]`, `/[airport]/carrito`, `not-found.tsx`) and Admin Panel (`/admin/login`, `/admin`, `/admin/lots`, `/admin/shipments`, `/admin/species`, `/admin/orders`, `/admin/tax`).
- **Modes:** `persuade` on `/` (city-first entry); `operate` on `/[airport]`, `/[airport]/carrito`, and `/admin/*`.
- **Audience:** Ecuadorian families ordering fresh artisanal Galápagos fish by kg on mobile for airport pickup (UIO/GYE/CUE), plus cooperative staff operating daily landings, flights, species, orders, and VAT rates.
- **Constraints:** Spanish UI (`lang="es"`), `America/Guayaquil` UTC-5, `.` decimal standard, no real product photos yet, `"Ir a pagar"` stays disabled, 0 serious/critical axe violations, all 431 unit + 65 E2E tests must pass.

## Direction contract

- **THESIS:** Pesca Artesanal Galápagos owns the warmth and authority of an artisanal coastal export label ("Etiqueta Costera") tied directly to real upcoming air-cargo flights, refusing the generic glossy ocean-blue seafood ecommerce template.
- **OWN-WORLD:** Committed deep Pacific cobalt (`#123E5E`) structural bands over warm salt-paper (`#FAF5EB`) and ivory (`#FFFDF8`) surfaces, saffron-ochre (`#D9821E`) primary actions paired with deep ink (`#102436`), kelp-green (`#1B6B50`) availability stamps, vermilion (`#B83A24`) veda/error alerts, double-rule framed export cards, `Bricolage Grotesque` display headings (Storefront), `Source Sans 3` UI/body, and `JetBrains Mono` strictly for IATA codes, flight numbers, weights, and prices.
- **STORY:** Families arriving on mobile immediately understand this is fresh cooperative catch tied to the next open flight to Quito, Guayaquil, or Cuenca, pick their airport, scan live kg availability and volume tiers, and build a server-priced cart with transparent airport pickup terms.
- **FIRST VIEWPORT:** Full-width Pacific cobalt opening band carrying the brand headline and live cooperative flight terms inset over a warm salt-paper three-airport selector (`UIO`, `GYE`, `CUE`) with double-rule framed cards and saffron actions.
- **FORM:** Etiqueta Costera (Artisanal Coastal Tin Lithograph), grounded list position 3, `seed:f588953df7a2ddb2`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
