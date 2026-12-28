// Rendered by the admin layout when the panel cannot work at all (missing
// AUTH_SECRET): a clear, non-crashing explanation instead of a 500 page.
// It names the variable, never a value, and is only reachable under /admin.

export default function AdminConfigError({ message }: { message: string }) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <div className="rounded-sm border border-[var(--border-rule)] bg-[var(--surface-card)] p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[var(--pacific-deep)]">
          El panel no está configurado
        </h1>
        <p className="mt-3 text-[var(--pacific-muted)]">
          La sesión del panel no se puede firmar, así que no es posible ingresar.
        </p>
        <p
          role="alert"
          className="mt-4 rounded-sm border border-[var(--vermilion-border)] bg-[var(--vermilion-soft)] px-4 py-3 text-sm font-medium text-[var(--vermilion-text)]"
        >
          {message}
        </p>
        <p className="mt-6 text-sm text-[var(--pacific-muted)]">
          Configura las variables de entorno del panel (ver la sección «Admin
          panel» del README) y reinicia el servidor.
        </p>
      </div>
    </main>
  );
}
