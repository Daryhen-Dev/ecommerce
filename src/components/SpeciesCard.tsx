import { cents, formatUsd } from "@/domain/money";
import { formatKilograms, grams } from "@/domain/weight";

import { formatPercentFromBps } from "@/lib/format";

import AddToCartForm from "./cart/AddToCartForm";
import AvailabilityBadge from "./AvailabilityBadge";

import type { CatalogItem } from "@/server/catalog-mapping";

/**
 * One species card: description, price per kg, order minimum and step,
 * volume discount tiers and availability. Presentational only; the
 * add-to-cart form is a client component rendered for AVAILABLE species
 * when the shipment is orderable.
 */
export default function SpeciesCard({
  item,
  orderable,
  shipmentId,
}: {
  item: CatalogItem;
  orderable: boolean;
  /** Current orderable shipment id; null when no flight is open. */
  shipmentId: string | null;
}) {
  const discountTiers = item.tiers.filter((tier) => tier.discountBps > 0);
  return (
    <article className="flex h-full flex-col gap-3 rounded-sm border border-[var(--border-rule)] bg-[var(--surface-card)] p-5 shadow-sm transition-coastal hover:border-[var(--pacific-deep)] sm:p-6">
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

      <div className="space-y-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--surface-sand)] px-3.5 py-2.5 text-sm text-[var(--pacific-ink)]">
        <p className="tabular-nums">
          Pedido mínimo{" "}
          <span className="font-semibold">
            {formatKilograms(grams(item.minOrderGrams))}
          </span>{" "}
          · en pasos de{" "}
          <span className="font-semibold">
            {formatKilograms(grams(item.orderStepGrams))}
          </span>
        </p>
        {discountTiers.length > 0 ? (
          <ul className="space-y-0.5 text-xs text-[var(--pacific-muted)] tabular-nums">
            {discountTiers.map((tier) => (
              <li key={tier.minTotalGrams}>
                Desde {formatKilograms(grams(tier.minTotalGrams))} en tu pedido:{" "}
                <span className="font-semibold text-[var(--pacific-deep)]">
                  {formatPercentFromBps(tier.discountBps)} de descuento
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-[var(--pacific-muted)]">
            Sin descuento por volumen
          </p>
        )}
      </div>

      <div className="mt-auto flex flex-col items-start gap-3 pt-2">
        <AvailabilityBadge availability={item.availability} />
        {!orderable && (
          <p className="text-sm text-[var(--pacific-muted)]">
            No pedible ahora: no hay vuelo abierto.
          </p>
        )}
        {orderable &&
          shipmentId !== null &&
          item.availability.state === "AVAILABLE" && (
            <AddToCartForm
              slug={item.slug}
              name={item.name}
              minOrderGrams={item.minOrderGrams}
              orderStepGrams={item.orderStepGrams}
              availableGrams={item.availability.availableGrams}
              shipmentId={shipmentId}
            />
          )}
      </div>
    </article>
  );
}
