// Shared Tailwind classes for the admin form controls. Kept in one place so
// every panel form renders the same control height, border and focus ring
// (the focus ring is the visible keyboard affordance axe checks).

/** Text input, select and datetime-local control. */
export const inputClass =
  "w-full rounded-sm border border-[var(--border-rule)] bg-white px-3 py-2 text-[var(--pacific-ink)] placeholder:text-[var(--pacific-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]";

/** One label + control + error group. */
export const fieldGroupClass = "flex flex-col gap-1.5";

/** Field label. */
export const labelClass = "text-sm font-semibold text-[var(--pacific-ink)]";

/** Helper text under a control. */
export const hintClass = "text-xs text-[var(--pacific-muted)]";

/** Primary submit button. */
export const submitButtonClass =
  "w-fit rounded-sm bg-[var(--pacific-deep)] px-4 py-2 text-sm font-semibold text-[var(--pacific-on-dark)] transition-coastal hover:bg-[var(--pacific-abyss)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]";

/** Secondary/inline button (close a lot, filter a list). */
export const inlineButtonClass =
  "rounded-sm border border-[var(--border-rule)] bg-[var(--surface-sand)] px-3 py-1.5 text-sm font-semibold text-[var(--pacific-ink)] transition-coastal hover:bg-[var(--surface-sand-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]";
