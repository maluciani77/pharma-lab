import type { Metadata } from "next";
import { PageHead } from "@/components/site/PageHead";
import { SectionHead } from "@/components/ui/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { empresa, certificaciones, indicadores } from "@/lib/data/empresa";

export const metadata: Metadata = {
  title: "El laboratorio",
  description:
    "Planta de elaboración, control de calidad analítico y dirección técnica de PharmaLab. Procedimientos, equipamiento y trazabilidad de cada lote.",
};

const areas = [
  {
    nombre: "Sala de pesada",
    detalle:
      "Cabina de flujo laminar con balanzas calibradas trimestralmente, de 0,1 mg a 30 kg. Doble pesada con testigo y registro firmado.",
  },
  {
    nombre: "Elaboración de semisólidos",
    detalle:
      "Homogeneizadores de alta cizalla y mezcladores al vacío de 5 a 200 kg, con control de temperatura y registro de parámetros por lote.",
  },
  {
    nombre: "Líquidos y lociones",
    detalle:
      "Reactores de acero 316L con agitación variable, filtración en línea y llenado semiautomático con control volumétrico.",
  },
  {
    nombre: "Área de activos sensibles",
    detalle:
      "Sector independiente con atmósfera de nitrógeno y luz amarilla para retinoides, cisteamina y vitamina C.",
  },
  {
    nombre: "Laboratorio fisicoquímico",
    detalle:
      "HPLC con detector UV-DAD para valoración de activo, pH-metros, viscosímetro rotacional y estufas de estabilidad acelerada.",
  },
  {
    nombre: "Microbiología",
    detalle:
      "Recuento de aerobios, hongos y levaduras, ausencia de patógenos y challenge test del sistema conservante.",
  },
];

const controles = [
  { etapa: "Materia prima", ensayo: "Identidad, pureza y certificado de análisis del proveedor", libera: "Analista" },
  { etapa: "En proceso", ensayo: "pH, aspecto, viscosidad y homogeneidad", libera: "Elaborador + testigo" },
  { etapa: "Producto terminado", ensayo: "Valoración de activo por HPLC y control microbiológico", libera: "Dirección técnica" },
  { etapa: "Estabilidad", ensayo: "Estudio acelerado a 40 °C / 75 % HR y ciclos de congelado", libera: "Desarrollo" },
  { etapa: "Archivo", ensayo: "Muestra de retención y protocolo por 5 años", libera: "Calidad" },
];

export default function Laboratorio() {
  return (
    <>
      <PageHead
        eyebrow="El laboratorio"
        titulo="Treinta y ocho años elaborando fórmulas que no admiten aproximaciones."
        bajada={empresa.descripcion}
        migas={[
          { href: "/", label: "Inicio" },
          { href: "/laboratorio", label: "Laboratorio" },
        ]}
      />

      <section className="shell py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr]">
          <div className="max-w-2xl space-y-6 text-[1.0625rem] leading-relaxed text-ink-700">
            <p className="font-display text-[1.4rem] leading-snug text-ink-900">
              PharmaLab nació en {empresa.fundacion} como un recetario magistral de barrio y hoy
              provee a más de mil doscientos profesionales en todo el país.
            </p>
            <p>
              Lo que no cambió es el criterio: una fórmula magistral es un medicamento elaborado
              para una persona concreta, y eso exige el mismo rigor que cualquier producción
              industrial. Cada preparado lleva lote, fecha de elaboración, vencimiento calculado
              sobre datos de estabilidad y la firma de quien lo liberó.
            </p>
            <p>
              Desde 2014 sumamos la división de laboratorio: desarrollo y producción de líneas
              dermocosméticas para consultorios, clínicas y marcas, además de la provisión de
              materias primas fraccionadas con certificado de análisis para otros recetarios y
              plantas cosméticas.
            </p>
            <p>
              La dirección técnica está a cargo de la{" "}
              <span className="text-ink-900">{empresa.direccoria}</span>, con un equipo de ocho
              farmacéuticos y cuatro analistas.
            </p>
          </div>

          <aside className="h-fit border border-ink-900/10 bg-white p-8">
            <p className="eyebrow text-brand-600">Ficha del establecimiento</p>
            <dl className="mt-6 divide-y divide-ink-900/10">
              {[
                ["Razón social", `${empresa.nombre} S.A.`],
                ["CUIT", empresa.cuit],
                ["Habilitación", empresa.habilitacion],
                ["Dirección técnica", empresa.direccoria],
                ["Casa central", empresa.direccion],
                ["Planta", "Parque Industrial Pilar, Buenos Aires"],
              ].map(([k, v]) => (
                <div key={k} className="py-3.5">
                  <dt className="text-[0.6875rem] uppercase tracking-wider text-ink-400">{k}</dt>
                  <dd className="mt-1 text-[0.875rem] leading-snug text-ink-800">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section id="planta" className="scroll-mt-24 border-y border-ink-900/10 bg-white py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Planta de elaboración"
            titulo="Seis áreas independientes, con flujos que no se cruzan."
            bajada="La separación física entre áreas evita la contaminación cruzada y permite trabajar activos incompatibles el mismo día."
          />
          <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a, i) => (
              <div key={a.nombre} className="bg-white p-8">
                <span className="font-mono text-[0.6875rem] text-brand-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[1.125rem] leading-snug text-ink-900">{a.nombre}</h3>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-600">{a.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="calidad" className="scroll-mt-24 shell py-20 lg:py-24">
        <SectionHead
          eyebrow="Control de calidad"
          titulo="Cinco puntos de control, cinco firmas."
          bajada="Ningún lote se despacha sin el protocolo completo. El archivo de muestras de retención permite reanalizar un lote hasta cinco años después."
        />
        <div className="overflow-x-auto border border-ink-900/10 bg-white">
          <table className="w-full min-w-[42rem] text-left text-[0.875rem]">
            <thead>
              <tr className="border-b border-ink-900/10 bg-paper-dim">
                <th className="px-6 py-4 text-[0.6875rem] font-medium uppercase tracking-wider text-ink-500">
                  Etapa
                </th>
                <th className="px-6 py-4 text-[0.6875rem] font-medium uppercase tracking-wider text-ink-500">
                  Ensayo
                </th>
                <th className="px-6 py-4 text-[0.6875rem] font-medium uppercase tracking-wider text-ink-500">
                  Responsable
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-900/[0.08]">
              {controles.map((c) => (
                <tr key={c.etapa} className="transition-colors hover:bg-paper">
                  <td className="px-6 py-4 font-medium text-ink-900">{c.etapa}</td>
                  <td className="px-6 py-4 text-ink-600">{c.ensayo}</td>
                  <td className="px-6 py-4 text-ink-600">{c.libera}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-4">
          {certificaciones.map((c) => (
            <div key={c.sigla} className="bg-paper p-8">
              <p className="font-mono text-[0.9375rem] text-sand-700">{c.sigla}</p>
              <h3 className="mt-4 text-[1.0625rem] leading-snug text-ink-900">{c.titulo}</h3>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-600">{c.detalle}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink-900/10 bg-ink-950 py-20 text-ink-300 lg:py-24">
        <div className="shell">
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            {indicadores.map((i) => (
              <div key={i.detalle}>
                <p className="font-display text-[2.4rem] leading-none text-white">
                  {i.valor}
                  <span className="text-[1.4rem] text-brand-300">{i.sufijo}</span>
                </p>
                <p className="mt-3 text-[0.8125rem] leading-snug text-ink-400">{i.detalle}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap gap-3 border-t border-white/10 pt-10">
            <ButtonLink href="/contacto" variant="light" size="lg">
              Coordinar una visita a planta
            </ButtonLink>
            <ButtonLink
              href="/productos"
              variant="ghost"
              size="lg"
              className="border border-white/25 text-white hover:bg-white/10"
            >
              Ver el catálogo
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
