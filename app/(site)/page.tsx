import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionHead } from "@/components/ui/SectionHead";
import { Rotulo } from "@/components/site/Rotulo";
import { empresa, indicadores, capacidades, certificaciones } from "@/lib/data/empresa";
import { precio } from "@/lib/data/productos";
import { listarLineas, listarDestacados } from "@/lib/repos/catalogo";
import { listarActivos, listarActivosDestacados } from "@/lib/repos/vademecum";

const pasos = [
  {
    n: "01",
    titulo: "Abrís tu cuenta",
    texto:
      "Completás el alta con tu matrícula o habilitación y cargás el certificado que acredita tu profesión.",
  },
  {
    n: "02",
    titulo: "Verificamos la acreditación",
    texto:
      "La dirección técnica valida la matrícula contra el registro oficial. Normalmente en menos de 24 h hábiles.",
  },
  {
    n: "03",
    titulo: "Pedís desde el portal",
    texto:
      "Accedés al catálogo con tu lista de precios, armás el pedido y adjuntás la prescripción cuando corresponde.",
  },
  {
    n: "04",
    titulo: "Elaboramos y entregamos",
    texto:
      "Seguís el estado del pedido en tiempo real, del control de calidad al despacho, con lote y vencimiento.",
  },
];

export default async function Home() {
  const [lineas, productosDestacados, vademecum, activosDestacados] = await Promise.all([
    listarLineas(),
    listarDestacados(),
    listarActivos(),
    listarActivosDestacados(),
  ]);

  return (
    <>
      {/* ─────────────── Hero ─────────────── */}
      <section className="relative overflow-hidden border-b border-ink-900/10">
        <div className="absolute inset-0 grid-lines opacity-70" aria-hidden />
        <div
          className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-brand-100/40 blur-3xl"
          aria-hidden
        />
        <div className="shell relative grid items-center gap-16 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="rise">
            <Badge tone="brand" className="mb-7">
              <span className="size-1.5 rounded-full bg-brand-500" aria-hidden />
              Desde {empresa.fundacion} · Habilitación ANMAT vigente
            </Badge>
            <h1 className="text-balance text-[2.6rem] leading-[1.06] text-ink-900 sm:text-[3.4rem] lg:text-[3.9rem]">
              Formulación magistral de{" "}
              <span className="italic text-brand-700">precisión</span> para dermatología y
              cosmética.
            </h1>
            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-ink-600 sm:text-[1.125rem]">
              Elaboramos preparados magistrales, líneas dermocosméticas de marca propia y
              materias primas fraccionadas. Cada lote sale con control analítico y trazabilidad
              completa.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/portal/registro" size="lg">
                Abrir cuenta profesional
              </ButtonLink>
              <ButtonLink href="/vademecum" variant="outline" size="lg">
                Consultar vademécum
              </ButtonLink>
            </div>
            <p className="mt-6 text-[0.8125rem] text-ink-500">
              Venta exclusiva a profesionales de la salud, centros de estética y laboratorios
              habilitados.
            </p>
          </div>

          <div className="lg:pl-8">
            <Rotulo />
          </div>
        </div>
      </section>

      {/* ─────────────── Indicadores ─────────────── */}
      <section className="border-b border-ink-900/10 bg-paper-dim">
        <div className="shell grid grid-cols-2 divide-ink-900/10 py-12 sm:divide-x lg:grid-cols-4">
          {indicadores.map((i) => (
            <div key={i.detalle} className="px-0 py-4 sm:px-8 sm:py-0 sm:first:pl-0 lg:last:pr-0">
              <p className="font-display text-[2.4rem] leading-none text-brand-700">
                {i.valor}
                <span className="text-[1.4rem] text-brand-500">{i.sufijo}</span>
              </p>
              <p className="mt-3 max-w-[14rem] text-[0.8125rem] leading-snug text-ink-600">
                {i.detalle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────── Líneas ─────────────── */}
      <section className="shell py-20 lg:py-28">
        <SectionHead
          eyebrow="Qué elaboramos"
          titulo="Cinco líneas, un mismo estándar de elaboración."
          bajada="De la fórmula individual para un paciente al lote de materia prima para una planta cosmética, todo se elabora en la misma planta y bajo los mismos procedimientos."
        />
        <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {lineas.map((l, idx) => (
            <Link
              key={l.slug}
              href={`/productos?linea=${l.slug}`}
              className="group relative flex flex-col bg-paper p-8 transition-colors duration-300 hover:bg-white"
            >
              <span className="font-mono text-[0.6875rem] text-ink-400">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-[1.375rem] text-ink-900 transition-colors group-hover:text-brand-700">
                {l.nombre}
              </h3>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-600">{l.sumario}</p>
              <p className="mt-6 border-t border-ink-900/10 pt-4 text-[0.75rem] text-ink-500">
                {l.publico}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-brand-700">
                Ver línea
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
          <div className="flex flex-col justify-center bg-ink-900 p-8 text-ink-300">
            <p className="eyebrow text-brand-300">Desarrollo a medida</p>
            <p className="mt-4 font-display text-[1.25rem] leading-snug text-white">
              ¿Necesitás una fórmula que no está en el catálogo?
            </p>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-400">
              Nuestro equipo de desarrollo trabaja sobre tu idea: fórmula, estabilidad y legajo
              técnico.
            </p>
            <Link
              href="/contacto"
              className="mt-6 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-brand-300 hover:text-white"
            >
              Hablar con desarrollo →
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────── Capacidades ─────────────── */}
      <section className="border-y border-ink-900/10 bg-white py-20 lg:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Capacidades"
            titulo="Un laboratorio, cuatro formas de trabajar con nosotros."
          />
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-2">
            {capacidades.map((c) => (
              <div key={c.numero} className="flex gap-6">
                <span className="font-mono text-[0.75rem] text-brand-500">{c.numero}</span>
                <div className="flex-1 border-t border-ink-900/10 pt-5">
                  <h3 className="text-[1.3rem] text-ink-900">{c.titulo}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{c.resumen}</p>
                  <ul className="mt-5 space-y-2">
                    {c.puntos.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.8125rem] text-ink-700">
                        <span className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-sand-400" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── Vademécum ─────────────── */}
      <section className="shell py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHead
              eyebrow="Vademécum"
              titulo={<>{vademecum.length} activos con monografía técnica.</>}
              bajada="Concentraciones de uso, vehículos compatibles, técnica de elaboración, estabilidad e incompatibilidades. La misma información que usa nuestra dirección técnica."
            >
              <ButtonLink href="/vademecum" variant="outline">
                Explorar el vademécum
              </ButtonLink>
            </SectionHead>
          </div>
          <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
            {activosDestacados.map((a) => (
              <Link
                key={a.slug}
                href={`/vademecum/${a.slug}`}
                className="group flex items-baseline justify-between gap-6 py-5 transition-colors hover:bg-white"
              >
                <div className="min-w-0">
                  <h3 className="text-[1.0625rem] text-ink-900 transition-colors group-hover:text-brand-700">
                    {a.nombre}
                  </h3>
                  <p className="mt-1 truncate text-[0.8125rem] text-ink-500">{a.grupo}</p>
                </div>
                <span className="shrink-0 font-mono text-[0.8125rem] text-ink-700">
                  {a.concentracion}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── Proceso ─────────────── */}
      <section className="relative overflow-hidden bg-ink-950 py-20 text-ink-300 lg:py-28">
        <div className="absolute inset-0 grid-dots opacity-[0.12]" aria-hidden />
        <div className="shell relative">
          <SectionHead
            invert
            eyebrow="Portal profesional"
            titulo="Pedidos en línea, con la acreditación verificada."
            bajada="El portal está reservado a profesionales acreditados. Verificamos cada matrícula antes de habilitar la cuenta, porque muchas de nuestras fórmulas requieren prescripción."
          />
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p) => (
              <div key={p.n} className="bg-ink-950 p-8">
                <span className="font-mono text-[0.75rem] text-brand-300">{p.n}</span>
                <h3 className="mt-5 text-[1.125rem] text-white">{p.titulo}</h3>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-400">{p.texto}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/portal/registro" variant="light" size="lg">
              Abrir cuenta profesional
            </ButtonLink>
            <ButtonLink
              href="/profesionales"
              size="lg"
              className="border border-white/25 text-white hover:bg-white/10"
              variant="ghost"
            >
              Cómo funciona la acreditación
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ─────────────── Destacados ─────────────── */}
      <section className="shell py-20 lg:py-28">
        <SectionHead
          eyebrow="Más pedidos"
          titulo="Fórmulas que salen todas las semanas."
          bajada="Los precios profesionales y la disponibilidad en tiempo real se ven al ingresar al portal."
        />
        <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {productosDestacados.slice(0, 6).map((p) => (
            <Link
              key={p.sku}
              href={`/productos/${p.slug}`}
              className="group flex flex-col bg-paper p-7 transition-colors duration-300 hover:bg-white"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[0.6875rem] text-ink-400">{p.sku}</span>
                {p.receta && <Badge tone="wait">Bajo receta</Badge>}
              </div>
              <h3 className="mt-5 text-[1.1875rem] leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
                {p.nombre}
              </h3>
              <p className="mt-2.5 text-[0.8125rem] text-ink-500">{p.presentacion}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {p.activos.slice(0, 3).map((a) => (
                  <li
                    key={a}
                    className="border border-ink-900/10 bg-white px-2 py-0.5 font-mono text-[0.6875rem] text-ink-600"
                  >
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex items-baseline gap-2 border-t border-ink-900/10 pt-5 text-ink-900">
                <span className="font-mono text-[0.9375rem]">{precio(p.precio)}</span>
                <span className="text-[0.6875rem] text-ink-400">+ IVA · lista profesional</span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────────────── Calidad ─────────────── */}
      <section className="border-t border-ink-900/10 bg-sand-50 py-20 lg:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Calidad"
            titulo="La trazabilidad no es un extra: es el producto."
            bajada="Cada lote se libera con protocolo firmado por la dirección técnica. Si un profesional nos pide el certificado de análisis de un pedido de hace dos años, lo tenemos."
          />
          <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {certificaciones.map((c) => (
              <div key={c.sigla} className="bg-sand-50 p-8">
                <p className="font-mono text-[0.9375rem] text-sand-700">{c.sigla}</p>
                <h3 className="mt-4 text-[1.0625rem] leading-snug text-ink-900">{c.titulo}</h3>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-600">{c.detalle}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/laboratorio" variant="outline">
              Conocer el laboratorio
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ─────────────── Cierre ─────────────── */}
      <section className="border-t border-ink-900/10 bg-white py-20 lg:py-24">
        <div className="shell flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-balance text-[2rem] leading-tight text-ink-900 sm:text-[2.5rem]">
              Trabajemos juntos en tu próxima fórmula.
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-600">
              Contanos qué necesitás: una fórmula puntual, una línea completa para tu consultorio
              o la provisión de materias primas para tu laboratorio.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/contacto" size="lg">
              Contactar al laboratorio
            </ButtonLink>
            <ButtonLink href="/portal/login" variant="outline" size="lg">
              Ya tengo cuenta
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
