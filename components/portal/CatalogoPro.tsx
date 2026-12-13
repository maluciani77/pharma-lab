"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { BotonAgregar, PanelCarrito, usarCarrito } from "@/components/portal/Carrito";
import { precio, type Linea, type Producto } from "@/lib/data/productos";

const stockLabel = {
  disponible: { t: "Disponible", tone: "ok" as const },
  bajo: { t: "Stock bajo", tone: "wait" as const },
  "a-pedido": { t: "A pedido", tone: "neutral" as const },
};

export function CatalogoPro({ productos, lineas }: { productos: Producto[]; lineas: Linea[] }) {
  const { precioPro } = usarCarrito();
  const [q, setQ] = useState("");
  const [linea, setLinea] = useState("");

  const filtrados = useMemo(() => {
    const t = q.trim().toLowerCase();
    return productos.filter((p) => {
      if (linea && p.linea !== linea) return false;
      if (!t) return true;
      return (
        p.nombre.toLowerCase().includes(t) ||
        p.sku.toLowerCase().includes(t) ||
        p.activos.some((a) => a.toLowerCase().includes(t))
      );
    });
  }, [productos, q, linea]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div>
        <div className="flex flex-col gap-4 border-b border-ink-900/10 pb-5 lg:flex-row lg:items-center">
          <div className="relative flex-1 lg:max-w-xs">
            <svg
              viewBox="0 0 20 20"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden
            >
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m12.8 12.8 4.2 4.2" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Producto, SKU o activo…"
              aria-label="Buscar en el catálogo"
              className="w-full border border-ink-900/15 bg-white py-2.5 pl-9 pr-3 text-sm text-ink-900 rounded-xs placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setLinea("")}
              className={`border px-3 py-1.5 text-[0.75rem] transition-colors rounded-xs ${
                linea === ""
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-ink-900/15 bg-white text-ink-700 hover:border-ink-900/35"
              }`}
            >
              Todas
            </button>
            {lineas.map((l) => (
              <button
                key={l.slug}
                onClick={() => setLinea(l.slug)}
                className={`border px-3 py-1.5 text-[0.75rem] transition-colors rounded-xs ${
                  linea === l.slug
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-ink-900/15 bg-white text-ink-700 hover:border-ink-900/35"
                }`}
              >
                {l.nombre}
              </button>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-ink-900/[0.08] border-b border-ink-900/[0.08] bg-white">
          {filtrados.map((p) => {
            const s = stockLabel[p.stock];
            return (
              <li key={p.sku} className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[0.6875rem] text-ink-400">{p.sku}</span>
                    <Badge tone={s.tone}>{s.t}</Badge>
                    {p.receta && <Badge tone="wait">Receta</Badge>}
                  </div>
                  <h3 className="mt-2 text-[1rem] leading-snug text-ink-900">{p.nombre}</h3>
                  <p className="mt-1 text-[0.8125rem] text-ink-500">
                    {p.formato} · {p.presentacion}
                    {p.minimo > 1 && ` · mínimo ${p.minimo} u.`}
                  </p>
                  <p className="mt-2 font-mono text-[0.6875rem] text-ink-500">
                    {p.activos.join(" · ")}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-5 sm:w-56 sm:justify-end">
                  <div className="text-right">
                    <p className="font-mono text-[0.9375rem] text-ink-900">
                      {precio(precioPro(p.precio))}
                    </p>
                    <p className="font-mono text-[0.6875rem] text-ink-400 line-through">
                      {precio(p.precio)}
                    </p>
                  </div>
                  <BotonAgregar producto={p} />
                </div>
              </li>
            );
          })}
        </ul>

        {filtrados.length === 0 && (
          <p className="border border-dashed border-ink-900/20 bg-white px-6 py-16 text-center text-[0.875rem] text-ink-500">
            No hay productos con ese criterio. Para una fórmula fuera de catálogo, usá el pedido
            magistral a medida.
          </p>
        )}
      </div>

      <div className="lg:sticky lg:top-24 lg:h-fit">
        <PanelCarrito />
      </div>
    </div>
  );
}
