import type { Metadata } from "next";
import { EstadoBadge } from "@/components/portal/EstadoPedido";
import { flujoPedido, estadoPedidoLabel } from "@/lib/data/portal";
import { listarPedidosLab } from "@/lib/repos/pedidos";
import { precio } from "@/lib/data/productos";

export const metadata: Metadata = { title: "Producción · Dirección técnica" };

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short" }).format(
    new Date(iso + "T12:00:00"),
  );

export default async function LabPedidos() {
  const pedidos = await listarPedidosLab();

  const porEstado = flujoPedido.map((e) => ({
    estado: e,
    items: pedidos.filter((p) => p.estado === e),
  }));

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="eyebrow text-brand-600">Producción</p>
        <h1 className="mt-3 text-[2rem] leading-tight text-ink-900">Cola de elaboración</h1>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-600">
          Vista por etapa. Cada tarjeta muestra el profesional que lo pidió, el contenido y el
          lote asignado una vez que entra en control de calidad.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        {porEstado.map((col) => (
          <section key={col.estado}>
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-ink-900/10 pb-2.5">
              <h2 className="text-[0.8125rem] font-medium text-ink-800">
                {estadoPedidoLabel[col.estado]}
              </h2>
              <span className="font-mono text-[0.6875rem] text-ink-400">{col.items.length}</span>
            </div>
            <ul className="space-y-3">
              {col.items.map((p) => (
                <li key={p.id} className="border border-ink-900/10 bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[0.75rem] text-ink-900">{p.id}</span>
                    <span className="text-[0.6875rem] text-ink-400">{fecha(p.fecha)}</span>
                  </div>
                  <p className="mt-2.5 text-[0.8125rem] leading-snug text-ink-800">
                    {p.items[0].nombre}
                    {p.items.length > 1 && (
                      <span className="text-ink-500"> +{p.items.length - 1}</span>
                    )}
                  </p>
                  {p.paciente && (
                    <p className="mt-1 text-[0.6875rem] text-ink-500">Paciente {p.paciente}</p>
                  )}
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-ink-900/[0.08] pt-2.5">
                    <span className="font-mono text-[0.75rem] text-ink-700">
                      {precio(p.total)}
                    </span>
                    {p.lote && (
                      <span className="font-mono text-[0.625rem] text-ink-400">{p.lote}</span>
                    )}
                  </div>
                </li>
              ))}
              {col.items.length === 0 && (
                <li className="border border-dashed border-ink-900/15 px-4 py-8 text-center text-[0.75rem] text-ink-400">
                  Sin pedidos
                </li>
              )}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto border border-ink-900/10 bg-white">
        <table className="w-full min-w-[40rem] text-left text-[0.875rem]">
          <thead>
            <tr className="border-b border-ink-900/10 bg-paper-dim">
              {["Pedido", "Fecha", "Contenido", "Estado", "Total"].map((h) => (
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
            {pedidos.map((p) => (
              <tr key={p.id} className="transition-colors hover:bg-paper">
                <td className="px-5 py-4 font-mono text-[0.8125rem] text-ink-900">{p.id}</td>
                <td className="px-5 py-4 text-ink-600">{fecha(p.fecha)}</td>
                <td className="px-5 py-4 text-ink-700">
                  {p.items.map((i) => i.nombre).join(", ")}
                </td>
                <td className="px-5 py-4">
                  <EstadoBadge estado={p.estado} />
                </td>
                <td className="px-5 py-4 font-mono text-ink-900">{precio(p.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
