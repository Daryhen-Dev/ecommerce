import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";

import FlightCard from "@/components/FlightCard";
import SpeciesCard from "@/components/SpeciesCard";
import CartLink from "@/components/cart/CartLink";
import { getCityCatalog } from "@/server/catalog";

export const dynamic = "force-dynamic";

// Memoized per request so generateMetadata and the page share one DB read.
const getCatalog = cache(getCityCatalog);

type PageProps = { params: Promise<{ airport: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { airport } = await params;
  const catalog = await getCatalog(airport);
  if (!catalog) {
    return {};
  }
  return {
    title: `Pescado fresco en ${catalog.airport.city} | Pesca Artesanal Galápagos`,
  };
}

export default async function CityCatalogPage({ params }: PageProps) {
  const { airport } = await params;
  const catalog = await getCatalog(airport);
  if (!catalog) {
    notFound();
  }

  // Row-level data problems were skipped by the mapping; log them server-side
  // (no PII) instead of failing the page.
  for (const warning of catalog.warnings) {
    console.warn(`[catalog ${catalog.airport.code}] ${warning}`);
  }

  return (
    <main className="w-full">
      <div className="bg-[var(--pacific-deep)] text-[var(--pacific-on-dark)]">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-6 sm:py-7">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[var(--pacific-on-dark)] sm:text-4xl">
              Pescado fresco para retirar en {catalog.airport.city}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="text-sm font-semibold text-[var(--pacific-on-dark)] underline underline-offset-4 transition-coastal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
            >
              Cambiar ciudad
            </Link>
            {catalog.shipment !== null && (
              <CartLink
                airportCode={catalog.airport.code}
                shipmentId={catalog.shipment.id}
              />
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 py-6 sm:px-6 sm:py-8">
        <FlightCard city={catalog.airport.city} shipment={catalog.shipment} />

        <section aria-labelledby="species-heading" className="mt-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="species-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--pacific-deep)]"
            >
              Especies para tu pedido
            </h2>
            <p className="text-sm text-[var(--pacific-muted)]">
              Precios por kilogramo · Descuento por volumen según total del pedido
            </p>
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {catalog.items.map((item) => (
              <li key={item.slug} className="h-full">
                <SpeciesCard
                  item={item}
                  orderable={catalog.shipment !== null}
                  shipmentId={catalog.shipment?.id ?? null}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
