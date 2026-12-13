"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/site/Logo";
import { Badge } from "@/components/ui/Badge";
import { estadoCertLabel, type Cuenta } from "@/lib/data/portal";
import { salir } from "@/app/portal/acciones";

const nav = [
  { href: "/portal", label: "Inicio", icono: "M3 10.5 10 4l7 6.5V17a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1v-6.5Z" },
  { href: "/portal/catalogo", label: "Catálogo", icono: "M3 4h14M3 10h14M3 16h9" },
  { href: "/portal/pedidos", label: "Pedidos", icono: "M5 3h7l3 3v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v4h4" },
  { href: "/portal/cuenta", label: "Mi cuenta", icono: "M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 7a6 6 0 0 1 12 0" },
];

const externos = [
  { href: "/vademecum", label: "Vademécum" },
  { href: "/contacto", label: "Soporte técnico" },
];

export function PortalShell({
  cuenta,
  demo,
  children,
}: {
  cuenta: Cuenta;
  demo: boolean;
  children: ReactNode;
}) {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);

  const tonoCert =
    cuenta.estadoCert === "verificado" ? "ok" : cuenta.estadoCert === "en-revision" ? "wait" : "stop";

  return (
    <div className="flex min-h-screen bg-paper-dim">
      {/* ── Barra lateral ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-ink-900/10 bg-paper transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          abierto ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-ink-900/10 px-6 py-5">
          <Logo sub={null} href="/portal" />
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="eyebrow mb-3 px-3 text-ink-400">Portal</p>
          <ul className="space-y-0.5">
            {nav.map((n) => {
              const activo = n.href === "/portal" ? path === n.href : path.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setAbierto(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 text-[0.875rem] transition-colors rounded-xs ${
                      activo
                        ? "bg-brand-600 text-white"
                        : "text-ink-700 hover:bg-ink-900/[0.045] hover:text-ink-900"
                    }`}
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="size-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d={n.icono} />
                    </svg>
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="eyebrow mb-3 mt-8 px-3 text-ink-400">Consulta</p>
          <ul className="space-y-0.5">
            {externos.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 text-[0.875rem] text-ink-700 transition-colors hover:bg-ink-900/[0.045] hover:text-ink-900 rounded-xs"
                >
                  {n.label}
                  <span className="text-ink-300">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-ink-900/10 p-4">
          <div className="border border-ink-900/10 bg-white p-4">
            <p className="text-[0.8125rem] font-medium leading-snug text-ink-900">
              {cuenta.nombre}
            </p>
            <p className="mt-1 text-[0.75rem] text-ink-500">{cuenta.matricula}</p>
            <div className="mt-3 flex items-center justify-between gap-2">
              <Badge tone={tonoCert}>{estadoCertLabel[cuenta.estadoCert]}</Badge>
              {demo ? (
                <Link
                  href="/"
                  className="text-[0.75rem] text-ink-500 transition-colors hover:text-ink-900"
                >
                  Salir
                </Link>
              ) : (
                <form action={salir}>
                  <button
                    type="submit"
                    className="text-[0.75rem] text-ink-500 transition-colors hover:text-ink-900"
                  >
                    Salir
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </aside>

      {abierto && (
        <button
          onClick={() => setAbierto(false)}
          className="fixed inset-0 z-40 bg-ink-950/35 lg:hidden"
          aria-label="Cerrar menú"
        />
      )}

      {/* ── Contenido ── */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-ink-900/10 bg-paper-dim/90 px-5 backdrop-blur-lg lg:px-10">
          <button
            onClick={() => setAbierto(true)}
            className="-ml-2 flex size-10 items-center justify-center lg:hidden"
            aria-label="Abrir menú"
          >
            <span className="space-y-1">
              <span className="block h-px w-5 bg-ink-900" />
              <span className="block h-px w-5 bg-ink-900" />
              <span className="block h-px w-5 bg-ink-900" />
            </span>
          </button>
          <p className="hidden text-[0.8125rem] text-ink-500 lg:block">
            {cuenta.listaPrecios} · descuento {cuenta.descuento} % · {cuenta.condicionPago}
          </p>
          {demo && (
            <span className="hidden border border-dashed border-brand-500/40 bg-brand-50 px-2.5 py-1 text-[0.6875rem] text-brand-700 lg:inline-flex">
              Modo demo
            </span>
          )}
          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/portal/catalogo"
              className="flex h-9 items-center bg-brand-700 px-4 text-[0.8125rem] font-medium text-white transition-colors hover:bg-brand-800"
            >
              Nuevo pedido
            </Link>
          </div>
        </header>

        <main className="flex-1 px-5 py-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
