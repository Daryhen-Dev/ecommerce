"use client";

// Add-to-cart form for one AVAILABLE species card. Client-side validation
// gives fast feedback; the server re-validates authoritatively when quoting
// the cart. Quantities already in the cart for this species count against
// the available grams.

import { useId, useRef, useState, type FormEvent } from "react";

import { formatKilograms, grams } from "@/domain/weight";
import { validateQuantityInput } from "@/lib/cart";

import { useCart } from "./useCart";

export interface AddToCartFormProps {
  slug: string;
  name: string;
  minOrderGrams: number;
  orderStepGrams: number;
  availableGrams: number;
  shipmentId: string;
}

export default function AddToCartForm({
  slug,
  name,
  minOrderGrams,
  orderStepGrams,
  availableGrams,
  shipmentId,
}: AddToCartFormProps) {
  const { addItem, items } = useCart(shipmentId);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  const inCart = items?.find((item) => item.slug === slug)?.grams ?? 0;
  const remaining = Math.max(availableGrams - inCart, 0);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = String(new FormData(event.currentTarget).get("quantity") ?? "");
    const result = validateQuantityInput(raw, {
      minGrams: minOrderGrams,
      stepGrams: orderStepGrams,
      availableGrams: remaining,
    });
    if (!result.ok) {
      setError(result.message);
      setConfirmation(null);
      return;
    }
    addItem(slug, result.grams);
    setError(null);
    setConfirmation(`Agregado: ${formatKilograms(grams(result.grams))} de ${name}`);
    event.currentTarget.reset();
    // Keep focus on the input for the next adjustment.
    inputRef.current?.focus();
  }

  return (
    <form onSubmit={onSubmit} className="w-full border-t border-[var(--border-subtle)] pt-3">
      <div className="flex flex-wrap items-end gap-2.5">
        <div className="min-w-0 flex-1">
          <label
            htmlFor={inputId}
            className="block text-sm font-semibold text-[var(--pacific-ink)]"
          >
            Cantidad (kg)
          </label>
          <input
            ref={inputRef}
            id={inputId}
            name="quantity"
            type="text"
            inputMode="decimal"
            placeholder="1.5"
            autoComplete="off"
            aria-describedby={error !== null ? `${hintId} ${errorId}` : hintId}
            aria-invalid={error !== null ? true : undefined}
            className="mt-1 w-28 rounded-sm border border-[var(--border-rule)] bg-white px-2.5 py-1.5 font-mono text-sm tabular-nums text-[var(--pacific-ink)] placeholder:text-[var(--pacific-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
          />
          <p id={hintId} className="mt-1 text-xs text-[var(--pacific-muted)]">
            Usa punto para decimales, ej. 7.5
          </p>
        </div>
        <button
          type="submit"
          className="rounded-sm bg-[var(--saffron)] px-3.5 py-2 text-sm font-bold text-[var(--pacific-ink)] transition-coastal hover:bg-[var(--saffron-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pacific-deep)]"
        >
          Agregar al carrito
        </button>
      </div>
      {error !== null && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-sm font-medium text-[var(--vermilion-text)]"
        >
          {error}
        </p>
      )}
      {confirmation !== null && (
        <p
          role="status"
          aria-live="polite"
          className="mt-2 text-sm font-medium text-[var(--kelp-text)]"
        >
          {confirmation}
        </p>
      )}
    </form>
  );
}
