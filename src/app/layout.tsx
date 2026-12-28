import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Source_Sans_3,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Pesca Artesanal Galápagos",
  description:
    "Pescado fresco de Galápagos, con retiro en los aeropuertos de Quito, Guayaquil y Cuenca.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${sourceSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--surface-paper)] text-[var(--pacific-ink)]">
        <header className="border-b-4 border-[var(--saffron)] bg-[var(--pacific-deep)] text-[var(--pacific-on-dark)]">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 font-display text-lg font-bold tracking-tight text-[var(--pacific-on-dark)] transition-coastal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--saffron)] bg-[var(--pacific-abyss)] text-[var(--saffron-soft)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 12c2.5-3.5 6-5 10.5-4.5 2.3.25 4.2 1.1 5.5 2.5-1.3 1.4-3.2 2.25-5.5 2.5C9 13 5.5 11.5 3 12Zm0 0 2.5-3M3 12l2.5 3m-2 4c2.2-1 4.3-1 6.5 0s4.3 1 6.5 0 4.3-1 6.5 0"
                  />
                </svg>
              </span>
              <span>Pesca Artesanal Galápagos</span>
            </Link>
            <p className="hidden text-xs font-medium tracking-wide text-[var(--pacific-on-dark-muted)] sm:block">
              Pesca fresca por kilo · Cooperativa de Galápagos
            </p>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-[var(--border-rule)] bg-[var(--surface-sand)]">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-[var(--pacific-muted)] sm:px-6">
            <span>Pescado artesanal de la cooperativa · Galápagos, Ecuador</span>
            <Link
              href="/admin"
              className="text-xs font-semibold text-[var(--pacific-deep)] underline underline-offset-4 transition-coastal hover:text-[var(--pacific-abyss)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--saffron)]"
            >
              Panel cooperativa
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
