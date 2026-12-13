import type { Metadata } from "next";
import { AuthShell } from "@/components/portal/AuthShell";
import { RegistroForm } from "@/components/portal/RegistroForm";
import { haySupabase } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Abrir cuenta profesional",
  description:
    "Alta de cuenta profesional en PharmaLab: verificación de matrícula o habilitación y acceso al portal de pedidos.",
};

export default function Registro() {
  return (
    <AuthShell
      aside={{
        eyebrow: "Alta profesional",
        titulo: "Verificamos cada matrícula antes de habilitar una cuenta.",
        texto:
          "No es burocracia: buena parte de nuestro catálogo requiere prescripción, y responder por lo que elaboramos empieza por saber quién lo pide.",
        puntos: [
          "Cotejo de la matrícula contra el registro oficial",
          "Revisión de vigencia del certificado presentado",
          "Asignación de lista de precios según perfil",
          "Documentación almacenada cifrada, sin compartir con terceros",
        ],
      }}
    >
      <RegistroForm demo={!haySupabase} />
    </AuthShell>
  );
}
