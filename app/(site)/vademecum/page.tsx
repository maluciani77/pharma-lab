import type { Metadata } from "next";
import { PageHead } from "@/components/site/PageHead";
import { VademecumTabla } from "@/components/site/VademecumTabla";
import { grupos } from "@/lib/data/vademecum";
import { listarActivos } from "@/lib/repos/vademecum";

export const metadata: Metadata = {
  title: "Vademécum",
  description:
    "Vademécum PharmaLab: monografías de activos dermatológicos y dermocosméticos con concentraciones de uso, vehículos compatibles, técnica de elaboración, estabilidad e incompatibilidades.",
};

export default async function Vademecum() {
  const vademecum = await listarActivos();

  return (
    <>
      <PageHead
        eyebrow="Vademécum"
        titulo={`${vademecum.length} activos, ${grupos.length} grupos terapéuticos.`}
        bajada="Concentraciones de uso, vehículos compatibles, técnica de elaboración, condiciones de conservación e incompatibilidades. Es la misma información con la que trabaja nuestra dirección técnica, abierta para que puedas prescribir con precisión."
        migas={[
          { href: "/", label: "Inicio" },
          { href: "/vademecum", label: "Vademécum" },
        ]}
      >
        <div className="border-l-2 border-sand-400 bg-sand-50 px-5 py-4">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-ink-700">
            <span className="font-medium text-ink-900">Uso profesional.</span> Esta información
            técnica está destinada a profesionales de la salud habilitados. No constituye consejo
            médico ni sustituye la evaluación clínica de cada paciente.
          </p>
        </div>
      </PageHead>

      <section className="shell py-14 lg:py-20">
        <VademecumTabla activos={vademecum} />
      </section>
    </>
  );
}
