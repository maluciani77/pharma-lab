import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/site/PageHead";
import { Catalogo } from "@/components/site/Catalogo";
import { ButtonLink } from "@/components/ui/Button";
import { listarProductos, listarLineas, obtenerLinea } from "@/lib/repos/catalogo";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Catálogo PharmaLab: preparados magistrales dermatológicos, línea dermocosmética, tricología, materias primas y bases para elaboración.",
};

const acciones = (
  <div className="flex flex-wrap gap-3">
    <ButtonLink href="/portal/login">Ver precios profesionales</ButtonLink>
    <ButtonLink href="/vademecum" variant="outline">
      Consultar vademécum
    </ButtonLink>
  </div>
);

const migas = [
  { href: "/" as const, label: "Inicio" },
  { href: "/productos" as const, label: "Productos" },
];

const bajadaGeneral =
  "Los precios que se muestran corresponden a la lista de catálogo. Al ingresar al portal con tu cuenta profesional vas a ver tu lista asignada, el stock en tiempo real y los plazos de elaboración.";

/** Encabezado + grilla: dependen de ?linea=, por eso van dentro de <Suspense>. */
async function CatalogoConFiltro({
  searchParams,
}: {
  searchParams: PageProps<"/productos">["searchParams"];
}) {
  const sp = await searchParams;
  const [productos, lineas, linea] = await Promise.all([
    listarProductos(),
    listarLineas(),
    obtenerLinea(typeof sp.linea === "string" ? sp.linea : ""),
  ]);

  return (
    <>
      <PageHead
        eyebrow={linea ? `Línea · ${linea.nombre}` : "Catálogo"}
        titulo={linea ? linea.nombre : "Todo lo que elaboramos, en un solo lugar."}
        bajada={linea ? linea.descripcion : bajadaGeneral}
        migas={migas}
      >
        {acciones}
      </PageHead>

      <section className="shell py-14 lg:py-16">
        <Catalogo productos={productos} lineas={lineas} lineaInicial={linea ? linea.slug : ""} />
      </section>
    </>
  );
}

function Esqueleto() {
  return (
    <>
      <PageHead
        eyebrow="Catálogo"
        titulo="Todo lo que elaboramos, en un solo lugar."
        bajada={bajadaGeneral}
        migas={migas}
      >
        {acciones}
      </PageHead>
      <section className="shell py-14 lg:py-16">
        <div className="h-16 border-b border-ink-900/10" />
        <div className="mt-10 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-60 animate-pulse bg-paper" />
          ))}
        </div>
      </section>
    </>
  );
}

export default async function Productos({ searchParams }: PageProps<"/productos">) {
  const lineas = await listarLineas();

  return (
    <>
      <Suspense fallback={<Esqueleto />}>
        <CatalogoConFiltro searchParams={searchParams} />
      </Suspense>

      <section className="border-t border-ink-900/10 bg-white py-16">
        <div className="shell">
          <p className="eyebrow mb-7 text-brand-600">Las cinco líneas</p>
          <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {lineas.map((l) => (
              <div key={l.slug} className="border-t border-ink-900/10 pt-4">
                <dt className="text-[1.0625rem] text-ink-900">{l.nombre}</dt>
                <dd className="mt-2 text-[0.8125rem] leading-relaxed text-ink-600">
                  {l.descripcion}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
