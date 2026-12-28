import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";

import FlightCard from "@/components/FlightCard";
import CartView from "@/components/cart/CartView";
import { getCityCatalog, listOtherCurrentShipmentIds } from "@/server/catalog";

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
    title: `Tu carrito | Pesca Artesanal Galápagos`,
  };
}

export default async function CartPage({ params }: PageProps) {
  const { airport } = await params;
  const catalog = await getCatalog(airport);
  if (!catalog) {
    notFound();
  }

  // Row-level data problems were skipped by the mapping; log them server-side
  // (no PII) instead of failing the page.
  for (const warning of catalog.warnings) {
    console.warn(`[cart ${catalog.airport.code}] ${warning}`);
  }

  // Current orderable shipment ids of the other cities: their carts are
  // live (untouched here); anything else stored in the browser is stale.
  const otherCityShipmentIds = await listOtherCurrentShipmentIds(
    catalog.airport.code,
  );

  const items = catalog.items.map((item) => ({
    slug: item.slug,
    name: item.name,
    pricePerKgCents: item.pricePerKgCents,
    minOrderGrams: item.minOrderGrams,
    orderStepGrams: item.orderStepGrams,
    availableGrams:
      item.availability.state === "AVAILABLE"
        ? item.availability.availableGrams
        : null,
  }));

  const shipment = catalog.shipment;

  return (
    <main className="w-full">
      <div className="bg-[var(--pacific-deep)] text-[var(--pacific-on-dark)]">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-6 sm:py-7">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[var(--pacific-on-dark)] sm:text-4xl">
              Tu carrito
            </h1>
            <span className="text-sm font-medium text-[var(--pacific-on-dark-muted)]">
              · {catalog.airport.city}
            </span>
          </div>
          <Link
            href={`/${catalog.airport.code.toLowerCase()}`}
            className="text-sm font-semibold text-[var(--pacific-on-dark)] underline underline-offset-4 transition-coastal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
          >
            Seguir comprando
          </Link>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 py-6 sm:px-6 sm:py-8">
        <FlightCard city={catalog.airport.city} shipment={shipment} />
        <CartView
          airportCode={catalog.airport.code}
          shipmentId={shipment?.id ?? ""}
          items={items}
          otherCityShipmentIds={otherCityShipmentIds}
        />
      </div>
    </main>
  );
}
