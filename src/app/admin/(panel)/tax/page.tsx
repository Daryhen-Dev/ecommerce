// VAT (IVA) section of the panel (S2, S3, S7): the rate in force for each
// category with its date, the rate scheduled for the future (clearly labelled
// as not applying yet) and the full append-only history, plus the form that
// appends a rate change.
//
// The page is a Server Component and reads the current instant once: the same
// `at` decides the in-force rate (through `resolveVatRates`, S4) and the status
// of every history row. Dynamic on purpose: the panel always reads the current
// operation state.
//
// Nothing here can edit or delete a rate: the history is rendered read-only and
// the Server Action only appends.

import type { Metadata } from "next";
import Link from "next/link";

import { registerTaxRate } from "@/app/admin/(panel)/tax/actions";
import AdminCard from "@/components/admin/AdminCard";
import TaxRateForm from "@/components/admin/TaxRateForm";
import { formatEcuadorDateTime, formatPercentFromBps } from "@/lib/format";
import {
  NO_RATE_IN_FORCE_MESSAGE,
  RATE_SCHEDULED_NOTICE,
  summarizeTaxRates,
  taxRateStatus,
  taxRateStatusLabel,
  type TaxRateHistoryEntry,
  type TaxRateStatus,
} from "@/lib/admin-tax";
import { listTaxRatesForAdmin } from "@/server/admin-tax";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "IVA | Pesca Artesanal Galápagos",
};

type TaxPageProps = {
  searchParams: Promise<{ created?: string }>;
};

/**
 * Percentage text of one stored rate. A corrupted row (outside 0..100 %) is
 * reported as invalid instead of crashing the history: the panel must still
 * show what the table holds.
 */
function rateLabel(rateBps: number): string {
  if (!Number.isSafeInteger(rateBps) || rateBps < 0 || rateBps > 10000) {
    return "inválida";
  }
  return formatPercentFromBps(rateBps);
}

/** Text badge: the status is always written, never colour-only. */
function RateStatusBadge({ status }: { status: TaxRateStatus }) {
  const label = taxRateStatusLabel(status);
  const tone =
    status === "IN_FORCE"
      ? "border-[var(--kelp-border)] bg-[var(--kelp-soft)] text-[var(--kelp-text)]"
      : status === "SCHEDULED"
        ? "border-[var(--scheduled-border)] bg-[var(--scheduled-soft)] text-[var(--scheduled-text)]"
        : "border-[var(--border-rule)] bg-[var(--surface-sand)] text-[var(--pacific-muted)]";
  return (
    <span className={`inline-block rounded-sm border px-2 py-0.5 font-mono text-xs font-semibold ${tone}`}>
      {label}
    </span>
  );
}

export default async function AdminTaxPage({ searchParams }: TaxPageProps) {
  const { created } = await searchParams;

  const at = new Date();
  const rates = await listTaxRatesForAdmin();
  const summary = summarizeTaxRates({ rates, at });
  const inForceFromByCategory = new Map(
    summary.map((row) => [row.category, row.inForce?.effectiveFrom ?? null] as const),
  );
  const hasScheduled = summary.some((row) => row.scheduled !== null);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--pacific-deep)]">IVA</h1>
        <Link
          href="/admin"
          className="text-sm font-semibold text-[var(--pacific-deep)] underline underline-offset-4 hover:text-[var(--pacific-abyss)]"
        >
          Panel
        </Link>
      </div>
      <p className="mt-2 max-w-2xl text-[var(--pacific-muted)]">
        El IVA que cobra la tienda sale de esta tabla. Un cambio de tarifa es una
        fila nueva con la fecha desde la que se aplica: el historial no se edita
        ni se borra, y los pedidos ya hechos conservan el IVA con el que se
        cobraron.
      </p>

      <p role="status" aria-live="polite" className="mt-4 text-sm font-semibold text-[var(--kelp-text)]">
        {created === "1" ? "Tarifa registrada." : ""}
      </p>

      <div className="mt-6 flex flex-col gap-6">
        <AdminCard title="Tarifa vigente">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Tarifa de IVA vigente por categoría, con la fecha desde la que se
                aplica y la próxima tarifa programada.
              </caption>
              <thead>
                <tr className="border-b border-[var(--border-rule)] bg-[var(--surface-sand)] text-xs font-semibold uppercase tracking-wide text-[var(--pacific-ink)]">
                  <th scope="col" className="px-3 py-2.5">
                    Categoría
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    IVA vigente
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Vigente desde
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Tarifa programada
                  </th>
                </tr>
              </thead>
              <tbody>
                {summary.map((row) => (
                  <tr key={row.category} className="border-b border-[var(--border-subtle)] align-top last:border-b-0">
                    <td className="px-3 py-3 font-semibold text-[var(--pacific-ink)]">{row.label}</td>
                    <td className="px-3 py-3">
                      {row.inForce === null ? (
                        <span className="font-medium text-[var(--vermilion-text)]">
                          {row.formError ?? NO_RATE_IN_FORCE_MESSAGE}
                        </span>
                      ) : (
                        <span className="font-mono font-semibold tabular-nums text-[var(--pacific-deep)]">
                          {rateLabel(row.inForce.rateBps)}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 font-mono text-xs tabular-nums text-[var(--pacific-muted)]">
                      {row.inForce === null
                        ? "—"
                        : formatEcuadorDateTime(row.inForce.effectiveFrom)}
                    </td>
                    <td className="px-3 py-3">
                      {row.scheduled === null ? (
                        <span className="text-[var(--pacific-muted)]">—</span>
                      ) : (
                        <>
                          <RateStatusBadge status="SCHEDULED" />
                          <span className="mt-1 block font-mono font-semibold tabular-nums text-[var(--pacific-deep)]">
                            {rateLabel(row.scheduled.rateBps)}
                          </span>
                          <span className="block font-mono text-xs tabular-nums text-[var(--pacific-muted)]">
                            desde {formatEcuadorDateTime(row.scheduled.effectiveFrom)}
                          </span>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {hasScheduled ? (
            <p className="mt-4 text-sm text-[var(--pacific-muted)]">{RATE_SCHEDULED_NOTICE}</p>
          ) : null}
        </AdminCard>

        <AdminCard title="Historial de tarifas">
          {rates.length === 0 ? (
            <p className="text-neutral-700">
              Todavía no hay tarifas registradas. La tienda no puede cotizar IVA
              sin una tarifa vigente por categoría.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Historial completo de tarifas de IVA, por categoría y de la más
                  reciente a la más antigua.
                </caption>
                <thead>
                  <tr className="border-b border-[var(--border-rule)] bg-[var(--surface-sand)] text-xs font-semibold uppercase tracking-wide text-[var(--pacific-ink)]">
                    <th scope="col" className="px-3 py-2.5">
                      Categoría
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Tarifa
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Vigente desde
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Estado
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Nota
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rates.map((rate) => {
                    const entry: TaxRateHistoryEntry = {
                      category: rate.category,
                      rateBps: rate.rateBps,
                      effectiveFrom: rate.effectiveFrom,
                    };
                    const status = taxRateStatus({
                      rate: entry,
                      at,
                      inForceEffectiveFrom: inForceFromByCategory.get(rate.category) ?? null,
                    });
                    const categoryLabel =
                      summary.find((row) => row.category === rate.category)?.label ??
                      rate.category;
                    return (
                      <tr key={rate.id} className="border-b border-[var(--border-subtle)] align-top last:border-b-0">
                        <td className="px-3 py-3 font-medium text-[var(--pacific-ink)]">{categoryLabel}</td>
                        <td className="px-3 py-3 font-mono font-semibold tabular-nums text-[var(--pacific-deep)]">{rateLabel(rate.rateBps)}</td>
                        <td className="px-3 py-3 font-mono text-xs tabular-nums text-[var(--pacific-muted)]">
                          {formatEcuadorDateTime(rate.effectiveFrom)}
                        </td>
                        <td className="px-3 py-3">
                          <RateStatusBadge status={status} />
                        </td>
                        <td className="px-3 py-3 text-[var(--pacific-muted)]">{rate.note ?? "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-4 text-sm text-[var(--pacific-muted)]">
            Las tarifas no se editan ni se borran: si hay que corregir el IVA, se
            registra una tarifa nueva desde la fecha de la corrección.
          </p>
        </AdminCard>

        <AdminCard title="Registrar cambio de tarifa">
          <TaxRateForm action={registerTaxRate} />
        </AdminCard>
      </div>
    </div>
  );
}
