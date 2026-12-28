// Chrome shared by every authenticated admin page: a header with the panel
// title and the logout form, plus the `main` landmark the pages fill in.

import Link from "next/link";
import type { ReactNode } from "react";

import { logoutAction } from "@/app/admin/(panel)/actions";

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-[var(--surface-paper)] text-[var(--pacific-ink)]">
      <header className="border-b border-[var(--border-rule)] bg-[var(--surface-sand)]">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <Link
            href="/admin"
            className="text-base font-bold text-[var(--pacific-deep)] transition-coastal hover:text-[var(--pacific-abyss)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
          >
            Panel de la cooperativa
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm font-semibold text-[var(--pacific-deep)] underline underline-offset-4 transition-coastal hover:text-[var(--pacific-abyss)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
            >
              Ver tienda
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-sm border border-[var(--border-rule)] bg-[var(--surface-card)] px-3.5 py-1.5 text-sm font-semibold text-[var(--pacific-ink)] transition-coastal hover:bg-[var(--surface-sand-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-6 sm:py-10">
        {children}
      </main>
    </div>
  );
}
