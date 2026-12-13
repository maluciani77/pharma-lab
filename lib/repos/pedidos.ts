import "server-only";

import { clienteServidor, perfilActual } from "@/lib/supabase/server";
import { aPedido } from "./mapeo";
import { pedidos as pedidosDemo, type Pedido } from "@/lib/data/portal";

const SELECT = "*, pedido_items(*)";

export async function listarPedidos(): Promise<Pedido[]> {
  const sb = await clienteServidor();
  if (!sb) return pedidosDemo;

  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return [];

  const { data, error } = await sb
    .from("pedidos")
    .select(SELECT)
    .neq("estado", "borrador")
    .order("creado", { ascending: false });

  if (error || !data) return [];
  return data.map((r) => aPedido(r as never));
}

export async function obtenerPedido(id: string): Promise<Pedido | undefined> {
  const sb = await clienteServidor();
  if (!sb) return pedidosDemo.find((p) => p.id === id);

  const { data, error } = await sb.from("pedidos").select(SELECT).eq("id", id).maybeSingle();
  if (error || !data) return undefined;
  return aPedido(data as never);
}

/** Cola de producción del laboratorio: todos los pedidos, de todas las cuentas. */
export async function listarPedidosLab(): Promise<Pedido[]> {
  const sb = await clienteServidor();
  if (!sb) return pedidosDemo;

  const { data, error } = await sb
    .from("pedidos")
    .select(SELECT)
    .neq("estado", "borrador")
    .order("creado", { ascending: false });

  if (error || !data) return [];
  return data.map((r) => aPedido(r as never));
}

/** Número de pedido legible: PED-26-0001 */
async function proximoNumero(sb: NonNullable<Awaited<ReturnType<typeof clienteServidor>>>) {
  const anio = new Date().getFullYear().toString().slice(-2);
  const { count } = await sb.from("pedidos").select("id", { count: "exact", head: true });
  return `PED-${anio}-${String((count ?? 0) + 1).padStart(4, "0")}`;
}

export type ItemNuevo = {
  sku: string;
  nombre: string;
  detalle: string;
  cantidad: number;
  unitario: number;
};

export async function crearPedido(entrada: {
  items: ItemNuevo[];
  entrega: string;
  paciente?: string;
  observaciones?: string;
}): Promise<{ ok: boolean; id?: string; error?: string }> {
  if (!entrada.items.length) return { ok: false, error: "El pedido está vacío." };

  const sb = await clienteServidor();
  if (!sb) {
    // Modo demo: devolvemos un número sin persistir nada.
    return { ok: true, id: "PED-26-DEMO" };
  }

  const perfil = await perfilActual();
  if (!perfil) return { ok: false, error: "Tenés que iniciar sesión para hacer un pedido." };
  if (perfil.estado_cert !== "verificado") {
    return {
      ok: false,
      error: "Tu acreditación todavía está en revisión. Te avisamos apenas quede habilitada.",
    };
  }

  const subtotal = entrada.items.reduce((a, i) => a + i.unitario * i.cantidad, 0);
  const id = await proximoNumero(sb);

  const { error: errPedido } = await sb.from("pedidos").insert({
    id,
    profesional_id: perfil.id,
    estado: "recibido",
    entrega: entrada.entrega,
    paciente: entrada.paciente ?? null,
    observaciones: entrada.observaciones ?? null,
    subtotal,
    total: Math.round(subtotal * 1.21),
  });
  if (errPedido) return { ok: false, error: errPedido.message };

  const { error: errItems } = await sb.from("pedido_items").insert(
    entrada.items.map((i) => ({
      pedido_id: id,
      sku: i.sku,
      nombre: i.nombre,
      detalle: i.detalle,
      cantidad: i.cantidad,
      unitario: i.unitario,
    })),
  );
  if (errItems) return { ok: false, error: errItems.message };

  return { ok: true, id };
}
