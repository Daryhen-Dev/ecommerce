// Bordered section wrapper shared by the admin pages. Optional title renders
// as the section heading, so a page reads as one heading per card.

import type { ReactNode } from "react";

export default function AdminCard({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-sm border border-[var(--border-rule)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-6">
      {title ? (
        <h2 className="text-lg font-bold text-[var(--pacific-deep)]">{title}</h2>
      ) : null}
      <div className={title ? "mt-4" : undefined}>{children}</div>
    </section>
  );
}
