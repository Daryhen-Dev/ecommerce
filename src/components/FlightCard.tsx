import type { ShipmentSummary } from "@/server/catalog-mapping";

import { formatEcuadorDateTime } from "@/lib/format";

/**
 * Next orderable flight for the city, or an info box when no flight is open.
 * Presentational only: all data comes from the page via props.
 */
export default function FlightCard({
  city,
  shipment,
}: {
  city: string;
  shipment: ShipmentSummary | null;
}) {
  return (
    <section
      aria-labelledby="flight-heading"
      className="rounded-sm border border-[var(--border-rule)] bg-[var(--surface-card)] px-4 py-3.5 shadow-sm sm:px-5 sm:py-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="flight-heading"
          className="font-display text-base font-bold text-[var(--pacific-deep)] sm:text-lg"
        >
          Próximo vuelo a {city}
        </h2>
        {shipment !== null && (
          <span className="rounded-sm border border-[var(--kelp-border)] bg-[var(--kelp-soft)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--kelp-text)]">
            Pedidos abiertos
          </span>
        )}
      </div>

      {shipment === null ? (
        <p className="mt-3 rounded-sm border border-[var(--scheduled-border)] bg-[var(--scheduled-soft)] px-3.5 py-2.5 text-sm font-medium text-[var(--scheduled-text)]">
          Por ahora no hay vuelos abiertos a {city}. Vuelve pronto.
        </p>
      ) : (
        <dl className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs sm:text-sm">
          <div className="flex items-baseline gap-1.5">
            <dt className="font-semibold text-[var(--pacific-muted)]">Vuelo</dt>
            <dd className="text-[var(--pacific-ink)]">
              <span className="font-mono font-semibold text-[var(--pacific-deep)]">
                {shipment.flightNumber}
              </span>
              {shipment.carrier !== null && (
                <span className="text-[var(--pacific-muted)]">
                  {" "}
                  · {shipment.carrier}
                </span>
              )}
            </dd>
          </div>

          <div className="flex items-baseline gap-1.5 rounded-sm border border-[var(--saffron-border)] bg-[var(--saffron-soft)] px-2 py-0.5">
            <dt className="font-semibold text-[var(--saffron-text)]">
              Pedidos hasta
            </dt>
            <dd className="font-mono font-semibold tabular-nums text-[var(--pacific-ink)]">
              {formatEcuadorDateTime(shipment.orderCutoffAt)}
            </dd>
          </div>

          <div className="flex items-baseline gap-1.5">
            <dt className="font-semibold text-[var(--pacific-muted)]">
              Salida
            </dt>
            <dd className="font-mono tabular-nums text-[var(--pacific-ink)]">
              {formatEcuadorDateTime(shipment.departsAt)}
            </dd>
          </div>

          <div className="flex items-baseline gap-1.5">
            <dt className="font-semibold text-[var(--pacific-muted)]">
              Llegada estimada
            </dt>
            <dd className="font-mono tabular-nums text-[var(--pacific-ink)]">
              {formatEcuadorDateTime(shipment.estimatedArrivalAt)}
            </dd>
          </div>

          <div className="flex items-baseline gap-1.5">
            <dt className="font-semibold text-[var(--pacific-deep)]">
              Retiro en el aeropuerto
            </dt>
            <dd className="font-mono font-medium tabular-nums text-[var(--pacific-ink)]">
              {formatEcuadorDateTime(shipment.pickupStartsAt)} –{" "}
              {formatEcuadorDateTime(shipment.pickupEndsAt)}
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
}
