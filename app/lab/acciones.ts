"use server";

import { revalidatePath } from "next/cache";
import { resolverSolicitud } from "@/lib/repos/solicitudes";
import type { EstadoCert } from "@/lib/data/portal";

export async function resolverAcreditacion(entrada: {
  certId?: string;
  estado: Extract<EstadoCert, "verificado" | "rechazado">;
  nota?: string;
}): Promise<{ ok: boolean; error?: string }> {
  // Sin certId estamos sobre los datos de ejemplo: solo cambia la pantalla.
  if (!entrada.certId) return { ok: true };

  const r = await resolverSolicitud({
    certId: entrada.certId,
    estado: entrada.estado,
    nota: entrada.nota,
  });

  if (r.ok) {
    revalidatePath("/lab");
    revalidatePath("/portal");
  }
  return r;
}
