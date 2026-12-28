import Link from "next/link";

import AvailabilityBadge from "@/components/AvailabilityBadge";
import { cents, formatUsd } from "@/domain/money";
import { formatKilograms, grams } from "@/domain/weight";
import { formatPercentFromBps } from "@/lib/format";
import { listAirports, listHomeShowcase } from "@/server/catalog";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [airports, showcaseItems] = await Promise.all([
    listAirports(),
    listHomeShowcase(),
  ]);

  return (
    <main className="w-full">
      <section className="bg-[var(--pacific-deep)] text-[var(--pacific-on-dark)]">
        <div className="mx-auto w-full max-w-5xl px-5 py-7 sm:px-6 sm:py-9">
          <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--pacific-on-dark)] sm:text-5xl">
            Pesca Artesanal Galápagos
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--pacific-on-dark-muted)] sm:text-lg">
            Pescado fresco capturado por nuestra cooperativa en Galápagos,
            vendido por kilo y enviado directo al próximo vuelo a tu ciudad.
          </p>

          <section aria-labelledby="airport-heading" className="mt-6">
            <h2
              id="airport-heading"
              className="text-sm font-semibold text-[var(--pacific-on-dark)] sm:text-base"
            >
              ¿En qué ciudad retiras tu pedido?
            </h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {airports.map((airport) => (
                <li key={airport.code} className="min-w-0">
                  <Link
                    href={`/${airport.code.toLowerCase()}`}
                    className="group flex h-full w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-sm border border-white/20 bg-[var(--surface-card)] px-4 py-3 text-[var(--pacific-ink)] shadow-sm transition-coastal hover:-translate-y-0.5 hover:border-[var(--saffron)] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-lg font-bold leading-tight text-[var(--pacific-ink)]">
                        {airport.city}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--pacific-muted)]">
                        {airport.name}
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[var(--saffron)] px-2.5 py-1.5 text-xs font-bold text-[var(--pacific-ink)] transition-coastal group-hover:bg-[var(--saffron-hover)]">
                      <span>Ver catálogo</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                        />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      <section
        aria-labelledby="showcase-heading"
        className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6 sm:py-10"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="showcase-heading"
            className="font-display text-2xl font-bold tracking-tight text-[var(--pacific-deep)] sm:text-3xl"
          >
            Pesca fresca de hoy
          </h2>
          <p className="text-sm text-[var(--pacific-muted)]">
            Precios por kilo · Elige tu ciudad arriba para armar tu pedido
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseItems.map((item) => {
            const discountTiers = item.tiers.filter(
              (tier) => tier.discountBps > 0,
            );
            return (
              <article
                key={item.slug}
                className="flex h-full flex-col gap-3 rounded-sm border border-[var(--border-rule)] bg-[var(--surface-card)] p-5 shadow-sm transition-coastal hover:border-[var(--pacific-deep)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                  <h3 className="font-display text-xl font-bold text-[var(--pacific-ink)]">
                    {item.name}
                  </h3>
                  <p className="font-mono text-lg font-semibold tabular-nums text-[var(--pacific-deep)]">
                    {formatUsd(cents(item.pricePerKgCents))}{" "}
                    <span className="font-sans text-sm font-normal text-[var(--pacific-muted)]">
                      / kg
                    </span>
                  </p>
                </div>

                {item.description !== null && (
                  <p className="text-sm leading-relaxed text-[var(--pacific-muted)]">
                    {item.description}
                  </p>
                )}

                <div className="space-y-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--surface-sand)] px-3 py-2 text-xs text-[var(--pacific-ink)] tabular-nums">
                  <p>
                    Mínimo{" "}
                    <span className="font-semibold">
                      {formatKilograms(grams(item.minOrderGrams))}
                    </span>{" "}
                    · pasos de{" "}
                    <span className="font-semibold">
                      {formatKilograms(grams(item.orderStepGrams))}
                    </span>
                  </p>
                  {discountTiers.length > 0 ? (
                    <p className="text-[var(--pacific-muted)]">
                      {discountTiers
                        .map(
                          (tier) =>
                            `Desde ${formatKilograms(grams(tier.minTotalGrams))}: ${formatPercentFromBps(tier.discountBps)}`,
                        )
                        .join(" · ")}
                    </p>
                  ) : (
                    <p className="text-[var(--pacific-muted)]">
                      Sin descuento por volumen
                    </p>
                  )}
                </div>

                <div className="mt-auto pt-1">
                  <AvailabilityBadge availability={item.availability} />
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 border border-[var(--border-rule)] bg-[var(--surface-sand)] px-4 py-3 text-sm text-[var(--pacific-ink)]">
          Llevas tu pedido desde el aeropuerto de tu ciudad; el retiro es
          responsabilidad del cliente.
        </p>
      </section>
    </main>
  );
}
