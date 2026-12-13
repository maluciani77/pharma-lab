import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Field, Input } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { estadoCertLabel } from "@/lib/data/portal";
import { cuentaActual } from "@/lib/repos/cuenta";
import { precio } from "@/lib/data/productos";

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "long", year: "numeric" }).format(
    new Date(iso + "T12:00:00"),
  );

export default async function Cuenta() {
  const { cuenta } = await cuentaActual();

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <p className="eyebrow text-brand-600">Mi cuenta</p>
        <h1 className="mt-3 text-[2rem] leading-tight text-ink-900">{cuenta.nombre}</h1>
        <p className="mt-2 text-[0.9375rem] text-ink-600">
          Cuenta {cuenta.id} · {cuenta.institucion}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-8">
          <section className="border border-ink-900/10 bg-white p-7">
            <h2 className="text-[1.125rem] text-ink-900">Datos profesionales</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Nombre y apellido" id="n">
                <Input id="n" defaultValue={cuenta.nombre} />
              </Field>
              <Field label="Matrícula" id="m">
                <Input id="m" defaultValue={cuenta.matricula} readOnly className="bg-paper-dim" />
              </Field>
              <Field label="Especialidad" id="e">
                <Input id="e" defaultValue={cuenta.especialidad} />
              </Field>
              <Field label="Institución" id="i">
                <Input id="i" defaultValue={cuenta.institucion} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Correo electrónico" id="c">
                  <Input id="c" type="email" defaultValue={cuenta.email} />
                </Field>
              </div>
            </div>
            <div className="mt-7 flex items-center gap-3 border-t border-ink-900/10 pt-6">
              <Button>Guardar cambios</Button>
              <p className="text-[0.75rem] text-ink-500">
                La matrícula solo puede modificarla la dirección técnica.
              </p>
            </div>
          </section>

          <section className="border border-ink-900/10 bg-white p-7">
            <h2 className="text-[1.125rem] text-ink-900">Condiciones comerciales</h2>
            <dl className="mt-6 divide-y divide-ink-900/10 border-t border-ink-900/10 text-[0.875rem]">
              {[
                ["Lista asignada", cuenta.listaPrecios],
                ["Descuento sobre catálogo", `${cuenta.descuento} %`],
                ["Condición de pago", cuenta.condicionPago],
                ["Saldo en cuenta corriente", precio(cuenta.cuentaCorriente)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-5 py-3.5">
                  <dt className="text-ink-500">{k}</dt>
                  <dd className="text-ink-900">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[0.75rem] leading-relaxed text-ink-500">
              Para revisar tu lista o ampliar el límite de cuenta corriente, escribinos a
              profesionales@pharmalab.com.ar.
            </p>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="border border-signal-ok/25 bg-signal-ok-soft p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow text-signal-ok">Acreditación</p>
              <Badge tone="ok">{estadoCertLabel[cuenta.estadoCert]}</Badge>
            </div>
            <p className="mt-4 text-[0.9375rem] leading-snug text-ink-900">
              Tu matrícula fue verificada contra el registro oficial.
            </p>
            <dl className="mt-5 space-y-2.5 border-t border-signal-ok/20 pt-4 text-[0.8125rem]">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-600">Documento</dt>
                <dd className="text-ink-900">matricula-benitez.pdf</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-600">Vence</dt>
                <dd className="text-ink-900">{fecha(cuenta.certVence)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-600">Alcance</dt>
                <dd className="text-ink-900">Catálogo completo</dd>
              </div>
            </dl>
            <button className="mt-5 w-full border border-signal-ok/30 bg-white py-2.5 text-[0.8125rem] font-medium text-signal-ok transition-colors hover:bg-signal-ok-soft">
              Cargar documentación actualizada
            </button>
          </div>

          <div className="border border-ink-900/10 bg-white p-7">
            <p className="eyebrow text-brand-600">Seguridad</p>
            <ul className="mt-4 divide-y divide-ink-900/10 border-t border-ink-900/10">
              {["Cambiar contraseña", "Verificación en dos pasos", "Sesiones activas"].map((s) => (
                <li key={s}>
                  <button className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-[0.8125rem] text-ink-700 transition-colors hover:text-brand-700">
                    {s}
                    <span className="text-ink-300">→</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-ink-900/10 p-7">
            <p className="text-[0.8125rem] leading-relaxed text-ink-600">
              Tu documentación se almacena cifrada y se usa únicamente para acreditar tu
              habilitación profesional.{" "}
              <Link href="/profesionales" className="text-brand-700 hover:underline">
                Ver política
              </Link>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
