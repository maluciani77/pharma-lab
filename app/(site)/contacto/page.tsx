import type { Metadata } from "next";
import { PageHead } from "@/components/site/PageHead";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { empresa } from "@/lib/data/empresa";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Teléfono, correo y direcciones de PharmaLab. Consultas de dirección técnica, desarrollo de marca propia y provisión de materias primas.",
};

const canales = [
  {
    titulo: "Consultas generales",
    mail: empresa.emailGeneral,
    tel: empresa.telefono,
    detalle: "Pedidos, estado de entregas y facturación.",
  },
  {
    titulo: "Dirección técnica",
    mail: empresa.emailLab,
    tel: "+54 11 4963-8814",
    detalle: "Compatibilidades, estabilidad, certificados de análisis y vehículos.",
  },
  {
    titulo: "Altas profesionales",
    mail: empresa.emailProfesionales,
    tel: empresa.whatsapp,
    detalle: "Acreditación, listas de precios y condiciones comerciales.",
  },
];

export default function Contacto() {
  return (
    <>
      <PageHead
        eyebrow="Contacto"
        titulo="Hablemos de tu fórmula."
        bajada="Respondemos consultas técnicas dentro del mismo día hábil. Para temas de compatibilidad o estabilidad, escribí directamente a la dirección técnica."
        migas={[
          { href: "/", label: "Inicio" },
          { href: "/contacto", label: "Contacto" },
        ]}
      />

      <section className="shell grid gap-16 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <h2 className="text-[1.75rem] text-ink-900">Escribinos</h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
            Completá el formulario y te contactamos a la brevedad. Si buscás abrir una cuenta para
            hacer pedidos, conviene usar el alta profesional del portal.
          </p>

          <form className="mt-9 grid gap-5 sm:grid-cols-2">
            <Field label="Nombre y apellido" id="nombre">
              <Input id="nombre" name="nombre" placeholder="Dra. Camila Benítez" />
            </Field>
            <Field label="Profesión o institución" id="prof">
              <Input id="prof" name="profesion" placeholder="Dermatóloga · Centro Palermo" />
            </Field>
            <Field label="Correo electrónico" id="email">
              <Input id="email" name="email" type="email" placeholder="nombre@consultorio.com" />
            </Field>
            <Field label="Teléfono" id="tel" hint="opcional">
              <Input id="tel" name="telefono" placeholder="+54 9 11 …" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Motivo de la consulta" id="motivo">
                <Select id="motivo" name="motivo" defaultValue="">
                  <option value="" disabled>
                    Elegí una opción
                  </option>
                  <option>Consulta técnica o de compatibilidad</option>
                  <option>Alta de cuenta profesional</option>
                  <option>Desarrollo de línea propia / marca blanca</option>
                  <option>Provisión de materias primas</option>
                  <option>Estado de un pedido</option>
                  <option>Otro</option>
                </Select>
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field
                label="Mensaje"
                id="msg"
                nota="No incluyas datos de salud de pacientes identificables en este formulario."
              >
                <Textarea id="msg" name="mensaje" rows={5} placeholder="Contanos qué necesitás…" />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" size="lg">
                Enviar consulta
              </Button>
            </div>
          </form>
        </div>

        <aside className="space-y-10">
          <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
            {canales.map((c) => (
              <div key={c.titulo} className="py-6">
                <p className="eyebrow text-brand-600">{c.titulo}</p>
                <p className="mt-3 font-mono text-[0.875rem] text-ink-900">{c.mail}</p>
                <p className="mt-1 font-mono text-[0.875rem] text-ink-700">{c.tel}</p>
                <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-500">{c.detalle}</p>
              </div>
            ))}
          </div>

          <div className="border border-ink-900/10 bg-white p-7">
            <p className="eyebrow text-brand-600">Direcciones</p>
            <div className="mt-5 space-y-5 text-[0.875rem] leading-relaxed text-ink-700">
              <div>
                <p className="font-medium text-ink-900">Casa central y atención al profesional</p>
                <p className="mt-1">{empresa.direccion}</p>
                <p className="mt-1 text-ink-500">{empresa.horarios}</p>
              </div>
              <div className="border-t border-ink-900/10 pt-5">
                <p className="font-medium text-ink-900">Planta de elaboración</p>
                <p className="mt-1">{empresa.planta}</p>
                <p className="mt-1 text-ink-500">Visitas con turno previo</p>
              </div>
            </div>
          </div>

          <div className="grid-dots border border-ink-900/10 p-7">
            <p className="font-display text-[1.125rem] leading-snug text-ink-900">
              {empresa.habilitacion}
            </p>
            <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-600">
              {empresa.direccoria}
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
