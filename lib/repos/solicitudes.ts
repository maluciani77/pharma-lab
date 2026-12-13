import "server-only";

import { clienteServidor } from "@/lib/supabase/server";
import { aSolicitud, aEstadoCertDB } from "./mapeo";
import { solicitudes as solicitudesDemo, type Solicitud, type EstadoCert } from "@/lib/data/portal";

export async function listarSolicitudes(): Promise<Solicitud[]> {
  const sb = await clienteServidor();
  if (!sb) return solicitudesDemo;

  const { data, error } = await sb
    .from("certificados")
    .select("*, profesionales(*), verificaciones(*)")
    .order("creado", { ascending: false });

  if (error || !data?.length) return solicitudesDemo;
  return data.map((r) => aSolicitud(r as never));
}

export async function metricasDelLab() {
  const sb = await clienteServidor();
  if (!sb) {
    const { metricasLab } = await import("@/lib/data/portal");
    return metricasLab;
  }

  const cuenta = async (tabla: "certificados" | "pedidos", col: string, val: string) => {
    const { count } = await sb
      .from(tabla)
      .select("id", { count: "exact", head: true })
      .eq(col, val);
    return String(count ?? 0);
  };

  return [
    {
      label: "Solicitudes por revisar",
      valor: await cuenta("certificados", "estado", "en_revision"),
      nota: "pendientes de resolución",
    },
    {
      label: "Pedidos en elaboración",
      valor: await cuenta("pedidos", "estado", "en_elaboracion"),
      nota: "en planta ahora",
    },
    {
      label: "Lotes en control",
      valor: await cuenta("pedidos", "estado", "control_calidad"),
      nota: "esperando liberación",
    },
    {
      label: "Cuentas verificadas",
      valor: await cuenta("certificados", "estado", "verificado"),
      nota: "acreditaciones vigentes",
    },
  ];
}

export async function resolverSolicitud(entrada: {
  certId: string;
  estado: Extract<EstadoCert, "verificado" | "rechazado">;
  nota?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const sb = await clienteServidor();
  if (!sb) return { ok: true }; // demo: solo cambia el estado en pantalla

  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return { ok: false, error: "Sesión no válida." };

  const estadoDB = aEstadoCertDB(entrada.estado);

  const { data: cert, error: errCert } = await sb
    .from("certificados")
    .update({
      estado: estadoDB,
      nota_interna: entrada.nota ?? null,
      revisado_por: user.id,
      revisado_en: new Date().toISOString(),
    })
    .eq("id", entrada.certId)
    .select("profesional_id")
    .single();

  if (errCert) return { ok: false, error: errCert.message };

  // Al aprobar se habilita la cuenta con la lista profesional B.
  const { error: errPerfil } = await sb
    .from("profesionales")
    .update(
      entrada.estado === "verificado"
        ? { estado_cert: "verificado", lista_precios: "Lista profesional B", descuento: 18 }
        : { estado_cert: "rechazado" },
    )
    .eq("id", cert.profesional_id);

  if (errPerfil) return { ok: false, error: errPerfil.message };
  return { ok: true };
}
