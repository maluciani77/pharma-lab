"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { precio, type Linea, type Producto } from "@/lib/data/productos";

const stockLabel = {
  disponible: { t: "Disponible", tone: "ok" as const },
  bajo: { t: "Stock bajo", tone: "wait" as const },
  "a-pedido": { t: "A pedido", tone: "neutral" as const },
};

export function Catalogo({
  productos,
  lineas,
  lineaInicial = "",
}: {
  productos: Producto[];
  lineas: Linea[];
  lineaInicial?: string;
}) {
  const [q, setQ] = useState("");
  const [linea, setLinea] = useState(lineaInicial);
  const [soloSinReceta, setSoloSinReceta] = useState(false);

  const filtrados = useMemo(() => {
    const t = q.trim().toLowerCase();
    return productos.filter((p) => {
      if (linea && p.linea !== linea) return false;
      if (soloSinReceta && p.receta) return false;
      if (!t) return true;
      return (
        p.nombre.toLowerCase().includes(t) ||
        p.sku.toLowerCase().includes(t) ||
        p.formato.toLowerCase().includes(t) ||
        p.activos.some((a) => a.toLowerCase().includes(t))
      );
    });
  }, [productos, q, linea, soloSinReceta]);

  return (
    <div>
      <div className="sticky top-[4.5rem] z-30 -mx-5 mb-10 border-b border-ink-900/10 bg-paper/90 px-5 py-4 backdrop-blur-lg md:-mx-8 md:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-sm">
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
              placeholder="Buscar producto, SKU o activo…"
              aria-label="Buscar en el catálogo"
              className="w-full border border-ink-900/15 bg-white py-2.5 pl-9 pr-3 text-sm text-ink-900 rounded-xs placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
            <label className="ml-1 flex cursor-pointer items-center gap-2 text-[0.75rem] text-ink-600">
              <input
                type="checkbox"
                checked={soloSinReceta}
                onChange={(e) => setSoloSinReceta(e.target.checked)}
                className="size-3.5 accent-brand-600"
              />
              Sin receta
            </label>
          </div>
        </div>
        <p className="mt-3 text-[0.75rem] text-ink-500">
          {filtrados.length} de {productos.length} productos
        </p>
      </div>

      {filtrados.length === 0 ? (
        <div className="border border-dashed border-ink-900/20 bg-white px-8 py-20 text-center">
          <p className="font-display text-[1.25rem] text-ink-900">Sin resultados</p>
          <p className="mx-auto mt-3 max-w-md text-[0.875rem] leading-relaxed text-ink-600">
            No encontramos productos con ese criterio. Probá con el nombre de un activo, o
            consultá el vademécum: muchas fórmulas se elaboran a pedido y no figuran en catálogo.
          </p>
          <Link
            href="/vademecum"
            className="mt-6 inline-flex text-[0.8125rem] font-medium text-brand-700 hover:underline"
          >
            Ir al vademécum →
          </Link>
        </div>
      ) : (
        <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((p) => {
            const s = stockLabel[p.stock];
            return (
              <Link
                key={p.sku}
                href={`/productos/${p.slug}`}
                className="group flex flex-col bg-paper p-7 transition-colors duration-300 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[0.6875rem] text-ink-400">{p.sku}</span>
                  <Badge tone={s.tone}>{s.t}</Badge>
                </div>
                <h3 className="mt-5 text-[1.1875rem] leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                  {p.nombre}
                </h3>
                <p className="mt-2 text-[0.8125rem] text-ink-500">
                  {p.formato} · {p.presentacion}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.activos.slice(0, 3).map((a) => (
                    <li
                      key={a}
                      className="border border-ink-900/10 bg-white px-2 py-0.5 font-mono text-[0.6875rem] text-ink-600"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-end justify-between gap-4 border-t border-ink-900/10 pt-5">
                  <p className="text-ink-900">
                    <span className="font-mono text-[0.9375rem]">{precio(p.precio)}</span>
                    <span className="ml-1.5 text-[0.6875rem] text-ink-400">+ IVA</span>
                  </p>
                  {p.receta && <Badge tone="wait">Bajo receta</Badge>}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
