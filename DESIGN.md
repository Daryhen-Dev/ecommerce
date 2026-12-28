---
name: Pesca Artesanal Galápagos
description: Etiqueta Costera — artisanal Galápagos coastal export-label design system for air-shipped fresh fish and cooperative operations.
colors:
  pacific-deep: "#123e5e"
  pacific-abyss: "#0b2a42"
  pacific-ink: "#102436"
  pacific-muted: "#455b6e"
  pacific-on-dark: "#faf5eb"
  pacific-on-dark-muted: "#c9dfee"
  surface-paper: "#faf5eb"
  surface-card: "#fffdf8"
  surface-sand: "#f1e9d9"
  surface-sand-strong: "#e7dcc7"
  border-rule: "#c8bda8"
  border-subtle: "#ddd3c0"
  saffron: "#d9821e"
  saffron-hover: "#c27014"
  saffron-soft: "#fdf0dc"
  saffron-text: "#7a4407"
  kelp: "#1b6b50"
  kelp-soft: "#e2f2eb"
  kelp-text: "#104936"
  vermilion: "#b83a24"
  vermilion-soft: "#fceae6"
  vermilion-text: "#8a2414"
  scheduled-soft: "#e5eff7"
  scheduled-text: "#0f3552"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Source Sans 3, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, Source Sans 3, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.3
  data-mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  sm: "2px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-storefront:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.pacific-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  button-storefront-hover:
    backgroundColor: "{colors.saffron-hover}"
    textColor: "{colors.pacific-ink}"
  button-admin:
    backgroundColor: "{colors.pacific-deep}"
    textColor: "{colors.pacific-on-dark}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  button-admin-hover:
    backgroundColor: "{colors.pacific-abyss}"
    textColor: "{colors.pacific-on-dark}"
  button-secondary:
    backgroundColor: "{colors.surface-sand}"
    textColor: "{colors.pacific-ink}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  input-field:
    backgroundColor: "#ffffff"
    textColor: "{colors.pacific-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  card-coastal:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.pacific-ink}"
    padding: "20px"
  card-admin:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.pacific-ink}"
    rounded: "{rounded.sm}"
    padding: "24px"
  badge-available:
    backgroundColor: "{colors.kelp-soft}"
    textColor: "{colors.kelp-text}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
---

# Design System: Pesca Artesanal Galápagos

## Overview
**Creative North Star: "Etiqueta Costera"**

Pesca Artesanal Galápagos takes its visual grammar from classic Ecuadorian coastal tin lithography and cooperative air-cargo export labels. Deep Pacific cobalt anchors the opening bands and cooperative header, warm salt-paper grounds every reading and shopping surface, and saffron-ochre marks the active storefront calls to action and irreversible flight cutoff deadlines. The result feels unmistakably maritime, warm, and honest — built for Ecuadorian families ordering fresh fish by the kilogram on a phone and for cooperative staff running daily landings, flights, species, orders, and VAT rates.

The system deliberately rejects two category clichés: glossy ocean-blue supermarket templates with stock wave photos and generic icon grids, and dark-mode luxury omakase aesthetics. It also locks the application to a unified daylight coastal palette (`color-scheme: light`), permanently preventing dark-mode browser overrides from bleaching text on light cards.

**Key Characteristics:**
- Product-first Storefront hierarchy: live fresh-catch species cards with `/kg` prices and availability lead on `/` and `/[airport]`, while city selection and next-flight dispatch windows stay compact and scannable.
- Committed full-width Pacific cobalt structural bands paired with warm salt-paper and ivory workspaces.
- Double-rule export-label framing on key anchor cards (cart `Totales`, admin login), paired with crisp single-border cards across the species catalog and Admin Operate surfaces.
- High-contrast saffron-ochre storefront actions always paired with deep Pacific ink text (never white-on-orange).
- Monospaced tabular numerals reserved strictly for flight numbers, kilograms, USD prices, percentages, and Ecuador timestamps.

## Colors
A warm, daylight coastal palette anchored in Pacific cobalt, salt-paper neutrals, and clear semantic stamps for freshness, seasonal vedas, and flight cutoffs.

### Primary
- **Pacific Deep** (`#123e5e`): Committed structural brand field for the global header, storefront hero bands, double-rule export frames, and Admin primary submit buttons.
- **Pacific Abyss** (`#0b2a42`): Recessed cobalt inset surface (flight terms box, IATA header badges) and hover state for Pacific Deep buttons.

### Secondary
- **Saffron Ochre** (`#d9821e`): Primary Storefront CTA background (`Ver pesca disponible`, `Agregar al carrito`, `Carrito`), global header seam, and keyboard focus ring.
- **Saffron Hover** (`#c27014`): Hover and active state for Storefront CTA buttons.

### Neutral
- **Salt Paper** (`#faf5eb`): Page canvas ground across both Storefront and Admin.
- **Coastal Ivory** (`#fffdf8`): Elevated card, table, and form container ground.
- **Warm Sand** (`#f1e9d9`): Secondary surface for table headers, species spec strips, admin top bar, secondary buttons, and footer.
- **Warm Sand Strong** (`#e7dcc7`): Hover state for secondary buttons and disabled `"Ir a pagar"` background.
- **Pacific Ink** (`#102436`): Primary text across all light surfaces and on Saffron Ochre buttons.
- **Pacific Muted** (`#455b6e`): Secondary metadata, helper captions, and descriptions tinted from Pacific cobalt.
- **Rule Sand** (`#c8bda8`) and **Subtle Rule** (`#ddd3c0`): Crisp outer and inner structural hairlines.

### Semantic
- **Kelp** (`#1b6b50`, soft `#e2f2eb`, text `#104936`): Available kilograms, open flights, paid orders, in-force IVA rates, and cart confirmations.
- **Saffron Warning** (soft `#fdf0dc`, border `#b56e15`, text `#7a4407`): Flight cutoff deadlines (`Pedidos hasta`), out-of-season species, and pending-payment orders.
- **Vermilion** (`#b83a24`, soft `#fceae6`, text `#8a2414`): Sold-out species, validation errors, form alerts, and destructive remove actions.
- **Scheduled Info** (soft `#e5eff7`, border `#123e5e`, text `#0f3552`): Scheduled future IVA rates and empty-flight notices.

**The Daylight Paper Rule.** The application commits to `color-scheme: light` and warm coastal paper (`#faf5eb`) everywhere; never introduce `prefers-color-scheme: dark` overrides that invert body text without inverting card surfaces.

**The Dark Ink on Saffron Rule.** Saffron Ochre (`#d9821e`) and Saffron Hover (`#c27014`) always pair with Pacific Ink (`#102436`) text to exceed 5.5:1 contrast; never set white text over saffron.

**The Tinted Neutral Rule.** Secondary copy and borders are always tinted from Pacific cobalt (`#455b6e`) or warm sand (`#c8bda8`), never flat Tailwind gray.

## Typography
**Display / Body / Data-Mono Fonts:** `Bricolage Grotesque` (weights 600, 700, 800) for Storefront display headings and brand wordmark; `Source Sans 3` (weights 400, 500, 600, 700) for all body copy, controls, and Admin Operate headings; `JetBrains Mono` (weights 500, 600) strictly for codes, kilograms, USD amounts, and Ecuador timestamps with `tabular-nums`.

### Hierarchy
- **Display** (`Bricolage Grotesque`, 800, `1.875rem` mobile / `3rem` desktop, line-height `1.06`, tracking `-0.025em`): Storefront hero `<h1>` titles.
- **Headline** (`Bricolage Grotesque`, 700, `1.5rem`–`1.875rem`, line-height `1.15`): Storefront section `<h2>` headings and city card names.
- **Title** (`Source Sans 3`, 700, `1.125rem`–`1.875rem`, line-height `1.25`): Admin page `<h1>`, `AdminCard` `<h2>`, and modal-free section headers.
- **Body** (`Source Sans 3`, 400, `1rem`, line-height `1.55`, measure `65–75ch`): Descriptions, cooperative instructions, and error guidance.
- **Label** (`Source Sans 3`, 600, `0.875rem`, line-height `1.3`): Form labels, table headers, and button text.
- **Data Mono** (`JetBrains Mono`, 500–600, `0.75rem`–`1.125rem`, `tabular-nums`): IATA codes (`UIO`, `GYE`, `CUE`), flight numbers (`DEMO-UIO-1`), prices (`$11.00 / kg`), weights (`200 kg`), order pickup codes, and Ecuador timestamps.

**The Operate Restraint Rule.** `Bricolage Grotesque` stays on Storefront brand/display surfaces; Admin Panel headings, labels, buttons, and data tables stay exclusively in `Source Sans 3` + `JetBrains Mono` so daily operational work remains calm and fast to scan.

## Layout
All primary views center inside a `max-w-5xl` (`64rem`) container with `20px` mobile horizontal padding (`px-5`) and `24px` tablet/desktop padding (`sm:px-6`). Breakpoints follow Tailwind's mobile-first ladder: `375px` baseline (zero horizontal scroll enforced by Playwright E2E), `sm` (`640px`) for multi-column grids and horizontal action bars, and `lg` (`1024px`) for the two-column storefront hero and three-column admin dashboard. Vertical rhythm separates major bands by `32px–48px` (`py-8` to `py-12`) and tightens element groups to `8px–16px` (`gap-2` to `gap-4`).

## Elevation & Depth
Hierarchy is driven primarily by tonal surface contrast (`#faf5eb` paper → `#fffdf8` ivory cards → `#f1e9d9` recessed sand strips) and crisp border weight (`1px` `#c8bda8` for standard cards vs `2px` `#123e5e` double-rule frames for hero/flight/receipt anchors). Subtle ambient shadows (`shadow-sm`: `0 1px 2px rgba(16, 36, 54, 0.06)`, hover `shadow-md`: `0 6px 18px rgba(16, 36, 54, 0.12)`) lift interactive airport cards slightly on hover (`-2px` Y). Zero-offset colored halos and hard offset shadows are never used.

## Shapes
Surfaces use crisp, print-inspired `2px` corners (`rounded-sm`) across cards, buttons, inputs, and status stamps to reinforce the lithographic label heritage, reserving full pills (`9999px`) solely for the circular coastal fish-and-wave cooperative emblem in the global header. Primary anchor panels (cart `Totales`, admin login) use a single-element double-rule frame (`2px solid #123e5e` outer border + `4px` ivory padding + `1px solid #c8bda8` inner rule) without nested card components.

## Components
- **Storefront CTA Button**: Bold saffron-ochre action built for immediate mobile thumb clarity. Sharp `2px` radius, `#d9821e` fill, `#102436` bold text, `10px 14px` padding; hover darkens to `#c27014`; `focus-visible` draws a `2px` `#123e5e` or `#ffffff` ring.
- **Admin Primary Button**: Authoritative Pacific cobalt submit button (`#123e5e` fill, `#faf5eb` text, `8px 16px` padding, `2px` radius); hover deepens to `#0b2a42`; disabled drops to 60% opacity.
- **Secondary / Inline Button**: Tactile warm-sand control (`#f1e9d9` fill, `1px solid #c8bda8`, `#102436` text, `6px 12px` padding) for filters and row actions (`Cerrar`, `Editar`, `Salir`); hover shifts to `#e7dcc7`.
- **Coastal Export Card**: Double-rule framed card (`2px solid #123e5e` outer, `1px solid #c8bda8` inner on `#fffdf8`) carrying airport links, `FlightCard` manifests, and cart `Totales`.
- **Admin Card**: Restrained ivory container (`#fffdf8`, `1px solid #c8bda8`, `2px` radius, `20px–24px` padding) with an optional `#123e5e` bold `<h2>` heading.
- **Form Input**: Crisp white field (`#ffffff`, `1px solid #c8bda8`, `#102436` text, `8px 12px` padding) with `2px` `#d9821e` focus ring and inline vermilion `FieldError` messages.
- **Semantic Status Badge**: Full-bordered monospaced stamp (`2px` radius, `4px 10px` padding) pairing color and explicit Spanish text (`Disponible`, `Agotado`, `Fuera de temporada`, `Abierto`, `En vigor`, `Programada`, `Pendiente de pago`).
- **Header & Footer Navigation**: Full-width Pacific cobalt global bar with a `4px` saffron bottom seam and circular coastal fish-and-wave mark, paired with a warm-sand cooperative footer (linking directly to `/admin`) and a restrained warm-sand `AdminShell` subheader (linking back to `/`) on `/admin/*`.

## Do's and Don'ts
### Do:
- **Do** use semantic CSS variables from `src/app/globals.css` (`--pacific-deep`, `--surface-paper`, `--surface-card`, `--saffron`, `--kelp-*`, `--vermilion-*`) so Storefront and Admin stay locked to one palette.
- **Do** pair every status color with explicit Spanish text and a full border (never color-only indicators).
- **Do** apply `font-mono tabular-nums` to all kilogram weights, USD prices, percentages, IATA codes, flight codes, and Ecuador timestamps.
- **Do** preserve `Bricolage Grotesque` for Storefront display headings and `Source Sans 3` for all Admin Operate UI controls and tables.

### Don't:
- **Don't** reintroduce `@media (prefers-color-scheme: dark)` overrides or stock `Arial` body font rules into `globals.css`.
- **Don't** place white text on `#d9821e` saffron buttons; always use `#102436` Pacific Ink.
- **Don't** add eyebrow/kicker labels above headings, one-sided colored bars on rounded boxes, or nested card wrappers.
- **Don't** duplicate section navigation links (`Desembarques`, `Vuelos`, `Especies`, `Pedidos`, `IVA`) inside `AdminShell` (they live on `/admin` dashboard cards).
