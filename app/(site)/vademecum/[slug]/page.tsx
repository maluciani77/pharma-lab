import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { vademecum } from "@/lib/data/vademecum";
import { obtenerActivo, listarActivos } from "@/lib/repos/vademecum";
import { listarProductos } from "@/lib/repos/catalogo";

// Todas las rutas reales se prerenderizan en generateStaticParams; con el resto
// (slug inexistente -> 404) alcanza con renderizar en el servidor.
export const instant = false;

export function generateStaticParams() {
  return vademecum.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/vademecum/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = await obtenerActivo(slug);
  if (!a) return { title: "Activo no encontrado" };
  return {
    title: `${a.nombre} — monografía`,
    description: `${a.nombre}: ${a.accion} Concentración de uso ${a.concentracion}.`,
  };
}

export default async function Monografia({ params }: PageProps<"/vademecum/[slug]">) {
  const { slug } = await params;
  const a = await obtenerActivo(slug);
  if (!a) notFound();

  const [productos, activos] = await Promise.all([listarProductos(), listarActivos()]);

  const clave = a.nombre.toLowerCase().split(" ")[0];
  const enCatalogo = productos.filter((p) =>
    p.activos.some((x) => x.toLowerCase().includes(clave)),
  );
  const mismoGrupo = activos.filter((o) => o.grupo === a.grupo && o.slug !== a.slug).slice(0, 5);

  const bloques = [
    { titulo: "Acción farmacológica", texto: a.accion },
    { titulo: "Técnica de elaboración", texto: a.tecnica },
    { titulo: "Conservación y vencimiento", texto: a.conservacion },
    { titulo: "Incompatibilidades", texto: a.incompatibilidades },
  ];

  return (
    <>
      <section className="border-b border-ink-900/10 bg-white">
        <div className="shell py-10">
          <nav className="flex flex-wrap items-center gap-2 text-[0.75rem] text-ink-500">
            <Link href="/" className="hover:text-brand-700">
              Inicio
            </Link>
            <span className="text-ink-300">/</span>
            <Link href="/vademecum" className="hover:text-brand-700">
              Vademécum
            </Link>
            <span className="text-ink-300">/</span>
            <span className="text-ink-700">{a.nombre}</span>
          </nav>
        </div>
      </section>

      <section className="shell grid gap-14 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <article>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="brand">{a.grupo}</Badge>
            {a.receta && <Badge tone="wait">Bajo receta</Badge>}
            {a.cas && (
              <span className="font-mono text-[0.75rem] text-ink-400">CAS {a.cas}</span>
            )}
          </div>

          <h1 className="mt-5 text-balance text-[2.2rem] leading-[1.1] text-ink-900 sm:text-[2.7rem]">
            {a.nombre}
          </h1>
          {a.sinonimos.length > 0 && (
            <p className="mt-3 font-display text-[1.0625rem] italic text-ink-500">
              {a.sinonimos.join(" · ")}
            </p>
          )}

          <div className="mt-10 space-y-9">
            {bloques.map((b) => (
              <div key={b.titulo} className="border-t border-ink-900/10 pt-5">
                <h2 className="eyebrow text-brand-600">{b.titulo}</h2>
                <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-700">
                  {b.texto}
                </p>
              </div>
            ))}

            <div className="border-t border-ink-900/10 pt-5">
              <h2 className="eyebrow text-brand-600">Indicaciones habituales</h2>
              <ul className="mt-4 space-y-2.5">
                {a.indicaciones.map((i) => (
                  <li key={i} className="flex gap-3 text-[0.9375rem] text-ink-700">
                    <span
                      className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-sand-400"
                      aria-hidden
                    />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-12 border-l-2 border-sand-400 bg-sand-50 px-5 py-4 text-[0.8125rem] leading-relaxed text-ink-700">
            Información técnica para profesionales habilitados. Las concentraciones indicadas son
            rangos de uso documentados y no constituyen una pauta de prescripción: la indicación,
            la concentración y el vehículo los define el profesional tratante.
          </p>
        </article>

        <aside className="space-y-8 lg:sticky lg:top-28 lg:h-fit">
          <div className="border border-ink-900/10 bg-white p-7">
            <p className="eyebrow text-brand-600">Ficha rápida</p>
            <dl className="mt-5 divide-y divide-ink-900/10 border-t border-ink-900/10 text-[0.8125rem]">
              <div className="py-3.5">
                <dt className="text-ink-500">Concentración de uso</dt>
                <dd className="mt-1 font-mono text-[0.9375rem] text-ink-900">{a.concentracion}</dd>
              </div>
              <div className="py-3.5">
                <dt className="text-ink-500">Vehículos disponibles</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {a.vehiculos.map((v) => (
                    <span
                      key={v}
                      className="border border-ink-900/10 bg-paper px-2 py-0.5 text-[0.75rem] text-ink-700"
                    >
                      {v}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-ink-500">Grupo</dt>
                <dd className="mt-1 text-ink-900">{a.grupo}</dd>
              </div>
              <div className="py-3.5">
                <dt className="text-ink-500">Prescripción</dt>
                <dd className="mt-1 text-ink-900">
                  {a.receta ? "Requiere receta profesional" : "No requiere receta"}
                </dd>
              </div>
            </dl>
            <div className="mt-6 space-y-2.5">
              <ButtonLink href="/portal/login" className="w-full">
                Pedir con este activo
              </ButtonLink>
              <ButtonLink href="/contacto" variant="outline" className="w-full">
                Consultar a dirección técnica
              </ButtonLink>
            </div>
          </div>

          {enCatalogo.length > 0 && (
            <div className="border border-ink-900/10 bg-white p-7">
              <p className="eyebrow text-brand-600">En catálogo</p>
              <ul className="mt-4 divide-y divide-ink-900/10 border-t border-ink-900/10">
                {enCatalogo.map((p) => (
                  <li key={p.sku}>
                    <Link href={`/productos/${p.slug}`} className="group block py-3.5">
                      <p className="text-[0.875rem] leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                        {p.nombre}
                      </p>
                      <p className="mt-1 font-mono text-[0.6875rem] text-ink-400">
                        {p.sku} · {p.presentacion}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {mismoGrupo.length > 0 && (
            <div className="border border-ink-900/10 p-7">
              <p className="eyebrow text-brand-600">Mismo grupo</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {mismoGrupo.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/vademecum/${o.slug}`}
                      className="inline-flex border border-ink-900/15 bg-white px-3 py-1.5 text-[0.8125rem] text-ink-800 transition-colors hover:border-brand-500 hover:text-brand-700"
                    >
                      {o.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </>
  );
}
