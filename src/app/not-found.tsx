import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-20 text-center sm:px-6">
      <div className="w-full max-w-xl border-2 border-[var(--pacific-deep)] bg-[var(--surface-card)] p-1 shadow-sm">
        <div className="border border-[var(--border-rule)] px-6 py-10 sm:px-10">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--pacific-deep)] sm:text-4xl">
            Página no encontrada (404)
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--pacific-muted)]">
            No encontramos la página que buscas. Puede que la ciudad no exista o
            que el enlace esté desactualizado.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-sm bg-[var(--saffron)] px-5 py-3 text-sm font-bold text-[var(--pacific-ink)] transition-coastal hover:bg-[var(--saffron-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pacific-deep)]"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
