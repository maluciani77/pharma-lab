import type { Metadata } from "next";
import { ColaVerificacion } from "@/components/portal/ColaVerificacion";
import { listarSolicitudes, metricasDelLab } from "@/lib/repos/solicitudes";

export const metadata: Metadata = { title: "Verificaciones · Dirección técnica" };

export default async function LabVerificaciones() {
  const [solicitudes, metricasLab] = await Promise.all([listarSolicitudes(), metricasDelLab()]);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="eyebrow text-brand-600">Dirección técnica</p>
        <h1 className="mt-3 text-[2rem] leading-tight text-ink-900">
          Verificación de acreditaciones
        </h1>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-600">
          Cada solicitud de alta se coteja contra el registro oficial correspondiente antes de
          habilitar la cuenta. La resolución queda firmada y archivada en el legajo del
          profesional.
        </p>
      </div>

      <div className="mb-8 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-4">
        {metricasLab.map((m) => (
          <div key={m.label} className="bg-white p-6">
            <p className="text-[0.6875rem] uppercase tracking-wider text-ink-400">{m.label}</p>
            <p className="mt-3 font-mono text-[1.75rem] leading-none text-ink-900">{m.valor}</p>
            <p className="mt-2.5 text-[0.75rem] text-ink-500">{m.nota}</p>
          </div>
        ))}
      </div>

      <ColaVerificacion solicitudes={solicitudes} />
    </div>
  );
}
