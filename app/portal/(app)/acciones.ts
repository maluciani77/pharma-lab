"use server";

import { revalidatePath } from "next/cache";
import { crearPedido, type ItemNuevo } from "@/lib/repos/pedidos";

export type ResultadoPedido = { ok: boolean; id?: string; error?: string };

export async function enviarPedido(entrada: {
  items: ItemNuevo[];
  entrega: string;
  paciente?: string;
  observaciones?: string;
}): Promise<ResultadoPedido> {
  const r = await crearPedido(entrada);
  if (r.ok) {
    revalidatePath("/portal");
    revalidatePath("/portal/pedidos");
    revalidatePath("/lab/pedidos");
  }
  return r;
}
