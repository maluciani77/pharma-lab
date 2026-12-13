import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/portal/AuthShell";
import { LoginForm } from "@/components/portal/LoginForm";
import { haySupabase } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Ingresar al portal",
  description: "Acceso al portal profesional de PharmaLab.",
};

// Lee ?volver= para devolver al usuario a donde quería entrar.
export const instant = false;

export default async function Login({ searchParams }: PageProps<"/portal/login">) {
  const sp = await searchParams;
  const volver = typeof sp.volver === "string" && sp.volver.startsWith("/") ? sp.volver : "/portal";

  return (
    <AuthShell
      aside={{
        eyebrow: "Portal profesional",
        titulo: "Tu vademécum, tus precios y tus pedidos, en un solo lugar.",
        texto:
          "El portal está reservado a profesionales con matrícula o habilitación verificada por nuestra dirección técnica.",
        puntos: [
          "Catálogo completo con tu lista de precios asignada",
          "Seguimiento del pedido, del control de calidad al despacho",
          "Historial de fórmulas y repetición en un clic",
          "Certificados de análisis y documentación de cada lote",
        ],
      }}
    >
      <h1 className="text-[2rem] leading-tight text-ink-900">Ingresar al portal</h1>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
        ¿Todavía no tenés cuenta?{" "}
        <Link
          href="/portal/registro"
          className="text-brand-700 underline decoration-brand-300 underline-offset-4"
        >
          Abrí tu cuenta profesional
        </Link>
        .
      </p>

      <LoginForm volver={volver} demo={!haySupabase} />

      <p className="mt-10 border-t border-ink-900/10 pt-6 text-[0.75rem] leading-relaxed text-ink-500">
        El acceso es personal e intransferible. La documentación de acreditación se almacena
        cifrada y se utiliza únicamente para verificar la habilitación profesional.
      </p>
    </AuthShell>
  );
}
