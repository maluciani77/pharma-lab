import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/PageHead";
import { SectionHead } from "@/components/ui/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Profesionales",
  description:
    "Cómo abrir una cuenta profesional en PharmaLab: documentación requerida según profesión, verificación de matrícula, listas de precios y condiciones de entrega.",
};

const perfiles = [
  {
    perfil: "Médico dermatólogo",
    documento: "Matrícula nacional o provincial vigente",
    extra: "Certificado de especialista, si lo tiene",
    acceso: "Catálogo completo, incluidos preparados bajo receta",
  },
  {
    perfil: "Médico de otra especialidad",
    documento: "Matrícula nacional o provincial vigente",
    extra: "—",
    acceso: "Catálogo completo dentro de su alcance de prescripción",
  },
  {
    perfil: "Cosmiatra / cosmetóloga",
    documento: "Título habilitante",
    extra: "Habilitación municipal del establecimiento",
    acceso: "Línea dermocosmética y peelings de uso profesional",
  },
  {
    perfil: "Farmacia o recetario",
    documento: "Habilitación del establecimiento",
    extra: "Matrícula de la dirección técnica",
    acceso: "Materias primas, bases y semielaborados",
  },
  {
    perfil: "Laboratorio cosmético",
    documento: "Legajo ANMAT de elaboración",
    extra: "Director técnico declarado",
    acceso: "Materias primas, semielaborados y desarrollo de marca propia",
  },
];

const condiciones = [
  {
    titulo: "Listas de precios",
    texto:
      "Al habilitar la cuenta se asigna una lista según perfil y volumen. La lista profesional B aplica un 18 % sobre precio de catálogo; la lista A, para laboratorios, se cotiza por volumen.",
  },
  {
    titulo: "Plazos de elaboración",
    texto:
      "Fórmulas de vademécum: 24 a 48 h. Activos sensibles o con cadena de frío: 72 h. Desarrollos de marca propia: de 3 a 6 semanas según estabilidad requerida.",
  },
  {
    titulo: "Entregas",
    texto:
      "Retiro en casa central y en planta Pilar sin cargo. Envíos a CABA y GBA en 24 h con cadena de frío cuando corresponde; al interior por transporte refrigerado.",
  },
  {
    titulo: "Condiciones de pago",
    texto:
      "Transferencia, débito automático o cuenta corriente a 30 días para cuentas con antigüedad mayor a seis meses y tres pedidos cumplidos.",
  },
  {
    titulo: "Prescripciones",
    texto:
      "Los preparados bajo receta requieren prescripción adjunta en el pedido. El portal acepta PDF o foto legible y la archiva junto al legajo del lote.",
  },
  {
    titulo: "Renovación de acreditación",
    texto:
      "El certificado se revalida cada 24 meses. El portal avisa 60 días antes del vencimiento y permite cargar la nueva documentación sin interrumpir los pedidos.",
  },
];

export default function Profesionales() {
  return (
    <>
      <PageHead
        eyebrow="Profesionales"
        titulo="Trabajamos solo con profesionales acreditados. Así se verifica."
        bajada="Buena parte de nuestro catálogo requiere prescripción o uso profesional. Antes de habilitar una cuenta validamos la matrícula o la habilitación contra el registro oficial correspondiente."
        migas={[
          { href: "/", label: "Inicio" },
          { href: "/profesionales", label: "Profesionales" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/portal/registro" size="lg">
            Abrir cuenta profesional
          </ButtonLink>
          <ButtonLink href="/portal/login" variant="outline" size="lg">
            Ya tengo cuenta
          </ButtonLink>
        </div>
      </PageHead>

      <section className="shell py-20 lg:py-24">
        <SectionHead
          eyebrow="Documentación"
          titulo="Qué pedimos según tu perfil."
          bajada="Si tu caso no encaja en ninguno de estos perfiles, escribinos y lo resolvemos por la vía que corresponda."
        />
        <div className="overflow-x-auto border border-ink-900/10 bg-white">
          <table className="w-full min-w-[52rem] text-left text-[0.875rem]">
            <thead>
              <tr className="border-b border-ink-900/10 bg-paper-dim">
                {["Perfil", "Documento obligatorio", "Documento adicional", "Acceso habilitado"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-6 py-4 text-[0.6875rem] font-medium uppercase tracking-wider text-ink-500"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-900/[0.08]">
              {perfiles.map((p) => (
                <tr key={p.perfil} className="transition-colors hover:bg-paper">
                  <td className="px-6 py-4 font-medium text-ink-900">{p.perfil}</td>
                  <td className="px-6 py-4 text-ink-700">{p.documento}</td>
                  <td className="px-6 py-4 text-ink-500">{p.extra}</td>
                  <td className="px-6 py-4 text-ink-600">{p.acceso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-[0.8125rem] text-ink-500">
          La documentación se almacena cifrada y se usa únicamente para acreditar la habilitación
          profesional. No se comparte con terceros.
        </p>
      </section>

      <section className="border-y border-ink-900/10 bg-white py-20 lg:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="El proceso"
            titulo="De la solicitud al primer pedido, en 24 horas hábiles."
          />
          <ol className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: "01",
                t: "Solicitud",
                d: "Completás el formulario con tus datos profesionales y adjuntás el certificado.",
                badge: "5 minutos",
              },
              {
                n: "02",
                t: "Verificación",
                d: "Cotejamos la matrícula contra el registro oficial y revisamos la vigencia del documento.",
                badge: "< 24 h hábiles",
              },
              {
                n: "03",
                t: "Habilitación",
                d: "Recibís el acceso al portal con tu lista de precios y condiciones asignadas.",
                badge: "Por correo",
              },
              {
                n: "04",
                t: "Primer pedido",
                d: "Armás el pedido en el portal y seguís su estado hasta la entrega.",
                badge: "24 a 72 h",
              },
            ].map((s) => (
              <li key={s.n} className="bg-white p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.75rem] text-brand-500">{s.n}</span>
                  <Badge tone="neutral">{s.badge}</Badge>
                </div>
                <h3 className="mt-5 text-[1.125rem] text-ink-900">{s.t}</h3>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-600">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-20 lg:py-24">
        <SectionHead eyebrow="Condiciones comerciales" titulo="Las reglas, por escrito." />
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2">
          {condiciones.map((c) => (
            <div key={c.titulo} className="border-t border-ink-900/10 pt-5">
              <h3 className="text-[1.125rem] text-ink-900">{c.titulo}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{c.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink-900/10 bg-sand-50 py-20 lg:py-24">
        <div className="shell flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-balance text-[2rem] leading-tight text-ink-900 sm:text-[2.4rem]">
              ¿Dudas antes de abrir la cuenta?
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-600">
              Escribinos a{" "}
              <Link
                href="/contacto"
                className="text-brand-700 underline decoration-brand-300 underline-offset-4"
              >
                profesionales@pharmalab.com.ar
              </Link>{" "}
              y te respondemos el mismo día hábil.
            </p>
          </div>
          <ButtonLink href="/portal/registro" size="lg">
            Abrir cuenta profesional
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
