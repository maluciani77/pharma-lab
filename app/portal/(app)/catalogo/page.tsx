import { CatalogoPro } from "@/components/portal/CatalogoPro";
import { listarProductos, listarLineas } from "@/lib/repos/catalogo";
import { cuentaActual } from "@/lib/repos/cuenta";

export default async function CatalogoPortal() {
  const [productos, lineas, { cuenta }] = await Promise.all([
    listarProductos(),
    listarLineas(),
    cuentaActual(),
  ]);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <p className="eyebrow text-brand-600">Catálogo</p>
        <h1 className="mt-3 text-[2rem] leading-tight text-ink-900">Armá tu pedido</h1>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-600">
          Los precios que ves ya tienen aplicado el {cuenta.descuento} % de tu {" "}
          {cuenta.listaPrecios.toLowerCase()}. Para una fórmula que no está en catálogo,
          escribinos: la elaboramos a medida.
        </p>
      </div>
      <CatalogoPro productos={productos} lineas={lineas} />
    </div>
  );
}
