import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { EstadoBadge } from "@/components/portal/EstadoPedido";
import { estadoCertLabel } from "@/lib/data/portal";
import { precio } from "@/lib/data/productos";
import { cuentaActual } from "@/lib/repos/cuenta";
import { listarPedidos } from "@/lib/repos/pedidos";
import { listarDestacados } from "@/lib/repos/catalogo";

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short", year: "numeric" }).format(
    new Date(iso + "T12:00:00"),
  );

export default async function PortalInicio() {
  const [{ cuenta }, pedidos, productosDestacados] = await Promise.all([
    cuentaActual(),
    listarPedidos(),
    listarDestacados(),
  ]);

  const activos = pedidos.filter((p) => p.estado !== "entregado");

  const tarjetas = [
    { label: "Pedidos en curso", valor: String(activos.length), nota: "seguimiento en tiempo real" },
    { label: "Cuenta corriente", valor: precio(cuenta.cuentaCorriente), nota: cuenta.condicionPago },
    { label: "Tu lista", valor: `${cuenta.descuento} %`, nota: cuenta.listaPrecios },
    { label: "Pedidos del año", valor: String(pedidos.length), nota: "en tu historial" },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-brand-600">Portal profesional</p>
          <h1 className="mt-3 text-[2rem] leading-tight text-ink-900">
            Hola, {cuenta.nombre.replace("Dra. ", "")}.
          </h1>
          <p className="mt-2 text-[0.9375rem] text-ink-600">
            {cuenta.institucion} · {cuenta.especialidad}
          </p>
        </div>
        <Badge tone="ok">
          <span className="size-1.5 rounded-full bg-signal-ok" aria-hidden />
          Acreditación {estadoCertLabel[cuenta.estadoCert].toLowerCase()} hasta{" "}
          {fecha(cuenta.certVence)}
        </Badge>
      </div>

      <div className="mt-9 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-4">
        {tarjetas.map((t) => (
          <div key={t.label} className="bg-white p-6">
            <p className="text-[0.6875rem] uppercase tracking-wider text-ink-400">{t.label}</p>
            <p className="mt-3 font-mono text-[1.5rem] leading-none text-ink-900">{t.valor}</p>
            <p className="mt-2.5 text-[0.75rem] leading-snug text-ink-500">{t.nota}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-[1.25rem] text-ink-900">Últimos pedidos</h2>
            <Link href="/portal/pedidos" className="text-[0.8125rem] text-brand-700 hover:underline">
              Ver todos →
            </Link>
          </div>
          <div className="overflow-x-auto border border-ink-900/10 bg-white">
            <table className="w-full min-w-[34rem] text-left text-[0.875rem]">
              <thead>
                <tr className="border-b border-ink-900/10 bg-paper-dim">
                  {["Pedido", "Fecha", "Estado", "Total"].map((h) => (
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
                {pedidos.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-12 text-center text-[0.8125rem] text-ink-500">
                      Todavía no hiciste ningún pedido. Entrá al catálogo y armá el primero.
                    </td>
                  </tr>
                )}
                {pedidos.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-paper">
                    <td className="px-5 py-4">
                      <Link
                        href={`/portal/pedidos/${p.id}`}
                        className="font-mono text-[0.8125rem] text-ink-900 hover:text-brand-700"
                      >
                        {p.id}
                      </Link>
                      <p className="mt-0.5 text-[0.75rem] text-ink-500">
                        {p.items.length} {p.items.length === 1 ? "ítem" : "ítems"}
                        {p.paciente && ` · ${p.paciente}`}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-ink-600">{fecha(p.fecha)}</td>
                    <td className="px-5 py-4">
                      <EstadoBadge estado={p.estado} />
                    </td>
                    <td className="px-5 py-4 font-mono text-ink-900">{precio(p.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-[1.25rem] text-ink-900">Repetir una fórmula</h2>
          <ul className="divide-y divide-ink-900/[0.08] border border-ink-900/10 bg-white">
            {productosDestacados.slice(0, 5).map((p) => (
              <li key={p.sku}>
                <Link
                  href="/portal/catalogo"
                  className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-paper"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[0.875rem] text-ink-900 transition-colors group-hover:text-brand-700">
                      {p.nombre}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.6875rem] text-ink-400">
                      {p.sku}
                    </span>
                  </span>
                  <span className="shrink-0 text-[0.8125rem] text-brand-700 opacity-0 transition-opacity group-hover:opacity-100">
                    Agregar →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 border border-ink-900/10 bg-ink-950 p-6 text-ink-300">
            <p className="eyebrow text-brand-300">Dirección técnica</p>
            <p className="mt-3 text-[0.9375rem] leading-snug text-white">
              ¿Dudas de compatibilidad o estabilidad?
            </p>
            <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-400">
              Escribinos antes de prescribir una combinación poco habitual. Respondemos el mismo
              día hábil.
            </p>
            <Link
              href="/contacto"
              className="mt-5 inline-flex text-[0.8125rem] font-medium text-brand-300 hover:text-white"
            >
              Consultar →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
