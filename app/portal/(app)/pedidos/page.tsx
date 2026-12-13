import Link from "next/link";
import { EstadoBadge } from "@/components/portal/EstadoPedido";
import { listarPedidos } from "@/lib/repos/pedidos";
import { precio } from "@/lib/data/productos";

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short", year: "numeric" }).format(
    new Date(iso + "T12:00:00"),
  );

export default async function Pedidos() {
  const pedidos = await listarPedidos();

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <p className="eyebrow text-brand-600">Pedidos</p>
        <h1 className="mt-3 text-[2rem] leading-tight text-ink-900">Tus pedidos</h1>
        <p className="mt-2 text-[0.9375rem] text-ink-600">
          Seguimiento de cada pedido, con lote y documentación del producto entregado.
        </p>
      </div>

      <div className="overflow-x-auto border border-ink-900/10 bg-white">
        <table className="w-full min-w-[46rem] text-left text-[0.875rem]">
          <thead>
            <tr className="border-b border-ink-900/10 bg-paper-dim">
              {["Pedido", "Fecha", "Contenido", "Estado", "Total", ""].map((h, i) => (
                <th
                  key={i}
                  className="px-5 py-3 text-[0.6875rem] font-medium uppercase tracking-wider text-ink-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-900/[0.08]">
            {pedidos.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center text-[0.875rem] text-ink-500">
                  Todavía no hiciste ningún pedido.
                </td>
              </tr>
            )}
            {pedidos.map((p) => (
              <tr key={p.id} className="transition-colors hover:bg-paper">
                <td className="px-5 py-4">
                  <span className="font-mono text-[0.8125rem] text-ink-900">{p.id}</span>
                  {p.lote && (
                    <p className="mt-0.5 font-mono text-[0.6875rem] text-ink-400">
                      Lote {p.lote}
                    </p>
                  )}
                </td>
                <td className="px-5 py-4 text-ink-600">{fecha(p.fecha)}</td>
                <td className="px-5 py-4">
                  <p className="max-w-xs truncate text-ink-800">
                    {p.items.map((i) => i.nombre).join(", ")}
                  </p>
                  {p.paciente && (
                    <p className="mt-0.5 text-[0.75rem] text-ink-500">Paciente: {p.paciente}</p>
                  )}
                </td>
                <td className="px-5 py-4">
                  <EstadoBadge estado={p.estado} />
                </td>
                <td className="px-5 py-4 font-mono text-ink-900">{precio(p.total)}</td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/portal/pedidos/${p.id}`}
                    className="text-[0.8125rem] font-medium text-brand-700 hover:underline"
                  >
                    Ver detalle →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
