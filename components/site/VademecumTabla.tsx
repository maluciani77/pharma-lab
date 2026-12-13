"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { grupos, type Activo } from "@/lib/data/vademecum";

export function VademecumTabla({ activos }: { activos: Activo[] }) {
  const [q, setQ] = useState("");
  const [grupo, setGrupo] = useState<string>("");
  const [orden, setOrden] = useState<"nombre" | "grupo">("nombre");

  const filtrados = useMemo(() => {
    const t = q.trim().toLowerCase();
    const r = activos.filter((a) => {
      if (grupo && a.grupo !== grupo) return false;
      if (!t) return true;
      return (
        a.nombre.toLowerCase().includes(t) ||
        a.sinonimos.some((s) => s.toLowerCase().includes(t)) ||
        a.accion.toLowerCase().includes(t) ||
        a.indicaciones.some((i) => i.toLowerCase().includes(t)) ||
        a.vehiculos.some((v) => v.toLowerCase().includes(t)) ||
        (a.cas ?? "").includes(t)
      );
    });
    return [...r].sort((x, y) =>
      orden === "nombre"
        ? x.nombre.localeCompare(y.nombre, "es")
        : x.grupo.localeCompare(y.grupo, "es") || x.nombre.localeCompare(y.nombre, "es"),
    );
  }, [activos, q, grupo, orden]);

  const porGrupo = useMemo(() => {
    const m = new Map<string, number>();
    activos.forEach((a) => m.set(a.grupo, (m.get(a.grupo) ?? 0) + 1));
    return m;
  }, [activos]);

  return (
    <div className="grid gap-10 lg:grid-cols-[14rem_1fr] lg:gap-14">
      {/* ── Filtros ── */}
      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="relative">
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
            placeholder="Activo, CAS, indicación…"
            aria-label="Buscar en el vademécum"
            className="w-full border border-ink-900/15 bg-white py-2.5 pl-9 pr-3 text-sm text-ink-900 rounded-xs placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
          />
        </div>

        <nav className="mt-7">
          <p className="eyebrow mb-3.5 text-ink-500">Grupo terapéutico</p>
          <ul className="space-y-px border-t border-ink-900/10">
            <li>
              <button
                onClick={() => setGrupo("")}
                className={`flex w-full items-baseline justify-between gap-3 border-b border-ink-900/[0.07] py-2.5 text-left text-[0.8125rem] transition-colors ${
                  grupo === "" ? "font-medium text-brand-700" : "text-ink-700 hover:text-ink-900"
                }`}
              >
                Todos
                <span className="font-mono text-[0.6875rem] text-ink-400">{activos.length}</span>
              </button>
            </li>
            {grupos.map((g) => (
              <li key={g}>
                <button
                  onClick={() => setGrupo(g)}
                  className={`flex w-full items-baseline justify-between gap-3 border-b border-ink-900/[0.07] py-2.5 text-left text-[0.8125rem] leading-snug transition-colors ${
                    grupo === g ? "font-medium text-brand-700" : "text-ink-700 hover:text-ink-900"
                  }`}
                >
                  {g}
                  <span className="font-mono text-[0.6875rem] text-ink-400">
                    {porGrupo.get(g) ?? 0}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-7 border-t border-ink-900/10 pt-5">
          <p className="eyebrow mb-3 text-ink-500">Ordenar por</p>
          <div className="flex gap-2">
            {(["nombre", "grupo"] as const).map((o) => (
              <button
                key={o}
                onClick={() => setOrden(o)}
                className={`border px-3 py-1.5 text-[0.75rem] capitalize transition-colors rounded-xs ${
                  orden === o
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-ink-900/15 bg-white text-ink-700 hover:border-ink-900/35"
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* ── Resultados ── */}
      <div>
        <p className="mb-4 text-[0.75rem] text-ink-500">
          {filtrados.length} {filtrados.length === 1 ? "activo" : "activos"}
          {grupo && <> en {grupo.toLowerCase()}</>}
        </p>

        {filtrados.length === 0 ? (
          <div className="border border-dashed border-ink-900/20 bg-white px-8 py-20 text-center">
            <p className="font-display text-[1.25rem] text-ink-900">Sin resultados</p>
            <p className="mx-auto mt-3 max-w-md text-[0.875rem] leading-relaxed text-ink-600">
              Nuestro vademécum cubre los activos de uso más frecuente. Si buscás uno que no
              figura, consultá a la dirección técnica: evaluamos su incorporación.
            </p>
            <Link
              href="/contacto"
              className="mt-6 inline-flex text-[0.8125rem] font-medium text-brand-700 hover:underline"
            >
              Consultar a dirección técnica →
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-ink-900/[0.08] border-y border-ink-900/[0.08]">
            {filtrados.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/vademecum/${a.slug}`}
                  className="group grid gap-x-6 gap-y-2 py-5 transition-colors hover:bg-white sm:grid-cols-[1fr_auto] sm:px-3 sm:-mx-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-[1.0625rem] text-ink-900 transition-colors group-hover:text-brand-700">
                        {a.nombre}
                      </h3>
                      {a.receta && <Badge tone="wait">Bajo receta</Badge>}
                    </div>
                    {a.sinonimos.length > 0 && (
                      <p className="mt-1 text-[0.75rem] italic text-ink-400">
                        {a.sinonimos.join(" · ")}
                      </p>
                    )}
                    <p className="mt-2 max-w-2xl text-[0.8125rem] leading-relaxed text-ink-600">
                      {a.accion}
                    </p>
                    <p className="mt-2.5 text-[0.75rem] text-ink-500">
                      <span className="text-brand-600">{a.grupo}</span>
                      {a.cas && <span className="font-mono"> · CAS {a.cas}</span>}
                    </p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="font-mono text-[0.875rem] text-ink-900">{a.concentracion}</p>
                    <p className="mt-1 text-[0.6875rem] text-ink-400">concentración de uso</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
