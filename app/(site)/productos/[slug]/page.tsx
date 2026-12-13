import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { productos, precio } from "@/lib/data/productos";
import { obtenerProducto, obtenerLinea, listarProductos } from "@/lib/repos/catalogo";
import { listarActivos } from "@/lib/repos/vademecum";

// Todas las rutas reales se prerenderizan en generateStaticParams; con el resto
// (slug inexistente -> 404) alcanza con renderizar en el servidor.
export const instant = false;

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await obtenerProducto(slug);
  if (!p) return { title: "Producto no encontrado" };
  return { title: p.nombre, description: p.descripcion };
}

const stockLabel = {
  disponible: { t: "Disponible", tone: "ok" as const },
  bajo: { t: "Stock bajo", tone: "wait" as const },
  "a-pedido": { t: "A pedido", tone: "neutral" as const },
};

export default async function ProductoDetalle({ params }: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const p = await obtenerProducto(slug);
  if (!p) notFound();

  const [linea, catalogo, vademecum] = await Promise.all([
    obtenerLinea(p.linea),
    listarProductos(),
    listarActivos(),
  ]);

  const s = stockLabel[p.stock];
  const relacionados = catalogo.filter((o) => o.linea === p.linea && o.sku !== p.sku).slice(0, 3);

  // Activos de la fórmula que tienen monografía en el vademécum
  const monografias = vademecum.filter((a) =>
    p.activos.some((x) => x.toLowerCase().includes(a.nombre.toLowerCase().split(" ")[0])),
  );

  return (
    <>
      <section className="border-b border-ink-900/10 bg-white">
        <div className="shell py-10">
          <nav className="flex flex-wrap items-center gap-2 text-[0.75rem] text-ink-500">
            <Link href="/" className="hover:text-brand-700">
              Inicio
            </Link>
            <span className="text-ink-300">/</span>
            <Link href="/productos" className="hover:text-brand-700">
              Productos
            </Link>
            {linea && (
              <>
                <span className="text-ink-300">/</span>
                <Link href={`/productos?linea=${linea.slug}`} className="hover:text-brand-700">
                  {linea.nombre}
                </Link>
              </>
            )}
          </nav>
        </div>
      </section>

      <section className="shell grid gap-14 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[0.75rem] text-ink-400">{p.sku}</span>
            <Badge tone={s.tone}>{s.t}</Badge>
            {p.receta && <Badge tone="wait">Requiere prescripción</Badge>}
          </div>

          <h1 className="mt-5 text-balance text-[2.2rem] leading-[1.1] text-ink-900 sm:text-[2.7rem]">
            {p.nombre}
          </h1>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-600">
            {p.descripcion}
          </p>

          <div className="mt-10">
            <p className="eyebrow mb-4 text-brand-600">Composición</p>
            <dl className="divide-y divide-ink-900/[0.08] border-y border-ink-900/[0.08]">
              {p.activos.map((a) => {
                const [nombre, ...conc] = a.split(/\s(?=[\d.,]+\s?%)/);
                return (
                  <div key={a} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="text-[0.9375rem] text-ink-800">{nombre}</dt>
                    <dd className="font-mono text-[0.875rem] text-ink-900">
                      {conc.join(" ") || "—"}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow mb-3 text-brand-600">Modo de uso</p>
              <p className="text-[0.9375rem] leading-relaxed text-ink-700">{p.uso}</p>
            </div>
            <div>
              <p className="eyebrow mb-3 text-brand-600">Presentación</p>
              <p className="text-[0.9375rem] leading-relaxed text-ink-700">
                {p.presentacion}
                <br />
                <span className="text-ink-500">Formato: {p.formato}</span>
                <br />
                <span className="text-ink-500">
                  Pedido mínimo: {p.minimo} {p.minimo === 1 ? "unidad" : "unidades"}
                </span>
              </p>
            </div>
          </div>

          {monografias.length > 0 && (
            <div className="mt-12 border border-ink-900/10 bg-white p-7">
              <p className="eyebrow text-brand-600">Monografías del vademécum</p>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-600">
                Ficha técnica completa de los activos de esta fórmula: vehículos compatibles,
                técnica de elaboración, estabilidad e incompatibilidades.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {monografias.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/vademecum/${a.slug}`}
                      className="inline-flex items-center gap-1.5 border border-ink-900/15 bg-paper px-3 py-1.5 text-[0.8125rem] text-ink-800 transition-colors hover:border-brand-500 hover:text-brand-700"
                    >
                      {a.nombre} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ── Panel de pedido ── */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="border border-ink-900/10 bg-white p-7">
            <p className="eyebrow text-brand-600">Precio de catálogo</p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="font-mono text-[1.75rem] text-ink-900">{precio(p.precio)}</span>
              <span className="text-[0.75rem] text-ink-500">+ IVA</span>
            </p>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-500">
              Las cuentas profesionales acceden a su lista asignada, con descuentos del 12 % al
              26 % según perfil y volumen.
            </p>

            <div className="mt-7 space-y-2.5">
              <ButtonLink href="/portal/login" className="w-full" size="lg">
                Ingresar para pedir
              </ButtonLink>
              <ButtonLink href="/portal/registro" variant="outline" className="w-full" size="lg">
                Abrir cuenta profesional
              </ButtonLink>
            </div>

            <dl className="mt-7 divide-y divide-ink-900/10 border-t border-ink-900/10 text-[0.8125rem]">
              {[
                ["Elaboración", p.linea === "dermatologia" ? "24 a 48 h hábiles" : "24 a 72 h hábiles"],
                ["Entrega", "Retiro sin cargo · envío a CABA y GBA en 24 h"],
                ["Documentación", "Rótulo con lote y vencimiento · COA a pedido"],
                [
                  "Prescripción",
                  p.receta ? "Obligatoria, se adjunta en el pedido" : "No requiere",
                ],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 py-3">
                  <dt className="w-28 shrink-0 text-ink-500">{k}</dt>
                  <dd className="text-ink-800">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-5 text-[0.75rem] leading-relaxed text-ink-500">
            Información destinada exclusivamente a profesionales de la salud. No constituye
            publicidad al público ni consejo médico.
          </p>
        </aside>
      </section>

      {relacionados.length > 0 && (
        <section className="border-t border-ink-900/10 bg-white py-16">
          <div className="shell">
            <p className="eyebrow mb-7 text-brand-600">También en {linea?.nombre}</p>
            <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-3">
              {relacionados.map((r) => (
                <Link
                  key={r.sku}
                  href={`/productos/${r.slug}`}
                  className="group bg-white p-7 transition-colors hover:bg-paper"
                >
                  <span className="font-mono text-[0.6875rem] text-ink-400">{r.sku}</span>
                  <h3 className="mt-4 text-[1.0625rem] leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                    {r.nombre}
                  </h3>
                  <p className="mt-2 text-[0.8125rem] text-ink-500">{r.presentacion}</p>
                  <p className="mt-4 font-mono text-[0.875rem] text-ink-900">{precio(r.precio)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
