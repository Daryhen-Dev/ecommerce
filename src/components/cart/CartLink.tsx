"use client";

// Header link to the cart page of this city, with the number of distinct
// species lines. Renders without a count until mounted (SSR-safe), then
// keeps the count in sync through the useCart hook.

import Link from "next/link";

import { useCart } from "./useCart";

export default function CartLink({
  airportCode,
  shipmentId,
}: {
  airportCode: string;
  shipmentId: string;
}) {
  const { items } = useCart(shipmentId);
  const label = items === null ? "Carrito" : `Carrito (${items.length})`;
  return (
    <Link
      href={`/${airportCode.toLowerCase()}/carrito`}
      className="inline-flex items-center gap-2 rounded-sm bg-[var(--saffron)] px-3.5 py-1.5 text-sm font-bold text-[var(--pacific-ink)] transition-coastal hover:bg-[var(--saffron-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4 shrink-0"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 4h2l1.6 8.2a1 1 0 0 0 1 .8h7.5a1 1 0 0 0 1-.8L17.5 6H5.5"
        />
        <circle cx="8.5" cy="16" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="16" r="1.2" fill="currentColor" stroke="none" />
      </svg>
      <span className="tabular-nums">{label}</span>
    </Link>
  );
}
