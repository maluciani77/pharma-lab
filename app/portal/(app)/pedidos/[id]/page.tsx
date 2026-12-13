import Link from "next/link";
import { notFound } from "next/navigation";
import { EstadoBadge } from "@/components/portal/EstadoPedido";
import { Badge } from "@/components/ui/Badge";
import { pedidos as pedidosDemo, flujoPedido, estadoPedidoLabel } from "@/lib/data/portal";
import { haySupabase } from "@/lib/supabase/config";
import { obtenerPedido } from "@/lib/repos/pedidos";
import { cuentaActual } from "@/lib/repos/cuenta";
import { precio } from "@/lib/data/productos";

// Todas las rutas reales se prerenderizan en generateStaticParams; con el resto
// (slug inexistente -> 404) alcanza con renderizar en el servidor.
export const instant = false;

export function generateStaticParams() {
  // Con base real los números de pedido se generan a demanda.
  return haySupabase ? [] : pedidosDemo.map((p) => ({ id: p.id }));
}

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "long", year: "numeric" }).format(
    new Date(iso + "T12:00:00"),
  );

export default async function PedidoDetalle({ params }: PageProps<"/portal/pedidos/[id]">) {
  const { id } = await params;
  const [p, { cuenta }] = await Promise.all([obtenerPedido(id), cuentaActual()]);
  if (!p) notFound();

  const idx = flujoPedido.indexOf(p.estado);
  const subtotal = p.items.reduce((a, i) => a + i.unitario * i.cantidad, 0);

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        href="/portal/pedidos"
        className="text-[0.8125rem] text-ink-500 transition-colors hover:text-ink-900"
      >
        ← Volver a pedidos
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="eyebrow text-brand-600">Pedido</p>
          <h1 className="mt-3 font-mono text-[1.75rem] text-ink-900">{p.id}</h1>
          <p className="mt-2 text-[0.9375rem] text-ink-600">
            Ingresado el {fecha(p.fecha)}
            {p.paciente && ` · Paciente ${p.paciente}`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <EstadoBadge estado={p.estado} />
          {p.lote && <Badge tone="neutral">Lote {p.lote}</Badge>}
        </div>
      </div>

      {/* ── Línea de tiempo ── */}
      <div className="mt-9 border border-ink-900/10 bg-white p-7">
        <p className="eyebrow mb-7 text-brand-600">Estado de elaboración</p>
        <ol className="grid gap-y-6 sm:grid-cols-5">
          {flujoPedido.map((e, i) => {
            const hecho = i <= idx;
            const actual = i === idx;
            return (
              <li key={e} className="relative flex items-start gap-3 sm:block">
                <div className="flex items-center sm:w-full">
                  <span
                    className={`z-10 flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      hecho ? "border-brand-600 bg-brand-600" : "border-ink-900/20 bg-white"
                    }`}
                    aria-hidden
                  >
                    {hecho && (
                      <svg viewBox="0 0 12 12" className="size-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="m2.5 6.2 2.3 2.3L9.5 3.8" />
                      </svg>
                    )}
                  </span>
                  <span
                    className={`hidden h-0.5 flex-1 sm:block ${
                      i < flujoPedido.length - 1
                        ? hecho && i < idx
                          ? "bg-brand-600"
                          : "bg-ink-900/12"
                        : "bg-transparent"
                    }`}
                  />
                </div>
                <div className="sm:mt-3 sm:pr-4">
                  <p
                    className={`text-[0.8125rem] leading-snug ${
                      actual
                        ? "font-medium text-brand-700"
                        : hecho
                          ? "text-ink-800"
                          : "text-ink-400"
                    }`}
                  >
                    {estadoPedidoLabel[e]}
                  </p>
                  {actual && (
                    <p className="mt-1 text-[0.6875rem] text-ink-500">Etapa actual</p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <h2 className="mb-4 text-[1.25rem] text-ink-900">Contenido</h2>
          <div className="overflow-x-auto border border-ink-900/10 bg-white">
            <table className="w-full min-w-[30rem] text-left text-[0.875rem]">
              <thead>
                <tr className="border-b border-ink-900/10 bg-paper-dim">
                  {["Producto", "Cant.", "Unitario", "Subtotal"].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-[0.6875rem] font-medium uppercase tracking-wider text-ink-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-900/[0.08]">
                {p.items.map((i) => (
                  <tr key={i.sku}>
                    <td className="px-5 py-4">
                      <p className="text-ink-900">{i.nombre}</p>
                      <p className="mt-0.5 font-mono text-[0.6875rem] text-ink-400">
                        {i.sku} · {i.detalle}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-mono text-ink-700">{i.cantidad}</td>
                    <td className="px-5 py-4 font-mono text-ink-700">{precio(i.unitario)}</td>
                    <td className="px-5 py-4 font-mono text-ink-900">
                      {precio(i.unitario * i.cantidad)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-ink-900/10 bg-paper-dim">
                <tr>
                  <td colSpan={3} className="px-5 py-3 text-right text-ink-600">
                    Subtotal
                  </td>
                  <td className="px-5 py-3 font-mono text-ink-900">{precio(subtotal)}</td>
                </tr>
                <tr>
                  <td colSpan={3} className="px-5 py-3 text-right text-ink-600">
                    IVA 21 %
                  </td>
                  <td className="px-5 py-3 font-mono text-ink-700">
                    {precio(Math.round(subtotal * 0.21))}
                  </td>
                </tr>
                <tr className="border-t border-ink-900/10">
                  <td colSpan={3} className="px-5 py-3 text-right font-medium text-ink-900">
                    Total
                  </td>
                  <td className="px-5 py-3 font-mono font-medium text-ink-900">
                    {precio(Math.round(subtotal * 1.21))}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {p.observaciones && (
            <div className="mt-5 border-l-2 border-sand-400 bg-sand-50 px-5 py-4">
              <p className="eyebrow text-sand-700">Observaciones</p>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-700">
                {p.observaciones}
              </p>
            </div>
          )}
        </section>

        <aside className="space-y-6">
          <div className="border border-ink-900/10 bg-white p-6">
            <p className="eyebrow text-brand-600">Entrega</p>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-700">{p.entrega}</p>
          </div>

          <div className="border border-ink-900/10 bg-white p-6">
            <p className="eyebrow text-brand-600">Documentación</p>
            <ul className="mt-4 divide-y divide-ink-900/10 border-t border-ink-900/10">
              {[
                { t: "Remito", d: p.estado === "entregado" || p.estado === "despachado" },
                { t: "Certificado de análisis del lote", d: Boolean(p.lote) },
                { t: "Factura electrónica", d: p.estado === "entregado" },
              ].map((doc) => (
                <li key={doc.t} className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[0.8125rem] text-ink-700">{doc.t}</span>
                  {doc.d ? (
                    <button className="text-[0.75rem] font-medium text-brand-700 hover:underline">
                      Descargar
                    </button>
                  ) : (
                    <span className="text-[0.75rem] text-ink-400">Pendiente</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-ink-900/10 bg-white p-6">
            <p className="eyebrow text-brand-600">Facturación</p>
            <dl className="mt-4 space-y-2.5 text-[0.8125rem]">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">Cuenta</dt>
                <dd className="text-ink-800">{cuenta.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">Lista</dt>
                <dd className="text-ink-800">{cuenta.listaPrecios}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">Condición</dt>
                <dd className="text-ink-800">{cuenta.condicionPago}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
