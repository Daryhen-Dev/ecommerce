// Species (especies) list for the panel (A5): every species with the
// configuration the cooperative edits — price, minimum, step, discount policy,
// VAT category and season — plus the edit link and the create button.
//
// Dynamic on purpose: the panel always reads the current operation state.

import type { Metadata } from "next";
import Link from "next/link";

import AdminCard from "@/components/admin/AdminCard";
import { inlineButtonClass } from "@/components/admin/form-styles";
import {
  discountPolicyLabel,
  seasonalWithoutSeasonMessage,
  vatCategoryLabel,
} from "@/lib/admin-species";
import { formatWeightLabel } from "@/lib/admin-lots";
import { cents, formatUsd } from "@/domain/money";
import { listSpeciesForAdmin } from "@/server/admin-species";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Especies | Pesca Artesanal Galápagos",
};

type SpeciesPageProps = {
  searchParams: Promise<{ saved?: string }>;
};

export default async function AdminSpeciesPage({ searchParams }: SpeciesPageProps) {
  const { saved } = await searchParams;
  const species = await listSpeciesForAdmin();

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--pacific-deep)]">
          Especies
        </h1>
        <Link
          href="/admin"
          className="text-sm font-semibold text-[var(--pacific-deep)] underline underline-offset-4 hover:text-[var(--pacific-abyss)]"
        >
          Panel
        </Link>
      </div>
      <p className="mt-2 max-w-2xl text-[var(--pacific-muted)]">
        El precio por kilo y los tramos de descuento son los que la tienda cobra
        en el siguiente pedido. Cambiar un precio no cambia los pedidos ya
        hechos: cada uno guarda el precio con el que se pagó.
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p role="status" aria-live="polite" className="text-sm font-semibold text-[var(--kelp-text)]">
          {saved === "1" ? "Cambios guardados." : ""}
        </p>
        <Link
          href="/admin/species/new"
          className="rounded-sm bg-[var(--pacific-deep)] px-4 py-2 text-sm font-semibold text-[var(--pacific-on-dark)] transition-coastal hover:bg-[var(--pacific-abyss)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
        >
          Nueva especie
        </Link>
      </div>

      <div className="mt-6">
        <AdminCard>
          {species.length === 0 ? (
            <p className="text-neutral-700">
              Todavía no hay especies. Crea la primera para empezar a vender.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Especies configuradas, en orden alfabético.
                </caption>
                <thead>
                  <tr className="border-b border-[var(--border-rule)] bg-[var(--surface-sand)] text-xs font-semibold uppercase tracking-wide text-[var(--pacific-ink)]">
                    <th scope="col" className="px-3 py-2.5">
                      Especie
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Precio por kilo
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Pedido mínimo
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Paso
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Descuento
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      IVA
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Temporada
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Acción
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {species.map((row) => {
                    const seasonWarning = seasonalWithoutSeasonMessage({
                      isSeasonal: row.isSeasonal,
                      seasonCount: row.seasonCount,
                    });
                    return (
                      <tr key={row.id} className="border-b border-[var(--border-subtle)] align-top last:border-b-0">
                        <td className="px-3 py-3">
                          <span className="font-semibold text-[var(--pacific-ink)]">{row.name}</span>
                          <span className="block font-mono text-xs text-[var(--pacific-muted)]">
                            {row.slug}
                          </span>
                          {row.active ? null : (
                            <span className="mt-1 inline-block rounded-sm border border-[var(--border-rule)] bg-[var(--surface-sand)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--pacific-muted)]">
                              Inactiva
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3 font-mono font-semibold tabular-nums text-[var(--pacific-deep)]">
                          {formatUsd(cents(row.pricePerKgCents))}
                        </td>
                        <td className="px-3 py-3 font-mono tabular-nums">
                          {formatWeightLabel(row.minOrderGrams)}
                        </td>
                        <td className="px-3 py-3 font-mono tabular-nums">
                          {formatWeightLabel(row.orderStepGrams)}
                        </td>
                        <td className="px-3 py-3">
                          {discountPolicyLabel(row.discountPolicy)}
                        </td>
                        <td className="px-3 py-3">{vatCategoryLabel(row.vatCategory)}</td>
                        <td className="px-3 py-3">
                          {row.isSeasonal ? (
                            <>
                              <span className="font-semibold">Sí</span>
                              <span className="block text-xs text-[var(--pacific-muted)]">
                                {row.seasonCount === 1
                                  ? "1 temporada"
                                  : `${row.seasonCount} temporadas`}
                              </span>
                              {seasonWarning === null ? null : (
                                <span className="mt-1 block text-xs font-semibold text-[var(--vermilion-text)]">
                                  Sin temporada: no se vende
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="text-[var(--pacific-muted)]">No</span>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <Link
                            href={`/admin/species/${row.slug}`}
                            className={inlineButtonClass + " inline-block"}
                          >
                            Editar
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </AdminCard>
      </div>

      <p className="mt-4 text-sm text-[var(--pacific-muted)]">
        Las especies no se borran: los pedidos las referencian. Una especie de
        temporada sin temporada registrada no se ofrece en la tienda.
      </p>
    </div>
  );
}
