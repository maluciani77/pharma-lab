import "server-only";

import { clienteServidor } from "@/lib/supabase/server";
import { aActivo } from "./mapeo";
import { vademecum as vademecumDemo, type Activo } from "@/lib/data/vademecum";

export async function listarActivos(): Promise<Activo[]> {
  const sb = await clienteServidor();
  if (!sb) return vademecumDemo;

  const { data, error } = await sb.from("activos_vademecum").select("*").order("nombre");
  if (error || !data?.length) return vademecumDemo;
  return data.map(aActivo);
}

export async function obtenerActivo(slug: string): Promise<Activo | undefined> {
  const sb = await clienteServidor();
  if (!sb) return vademecumDemo.find((a) => a.slug === slug);

  const { data, error } = await sb
    .from("activos_vademecum")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return vademecumDemo.find((a) => a.slug === slug);
  return aActivo(data);
}

export async function listarActivosDestacados(): Promise<Activo[]> {
  return (await listarActivos()).filter((a) => a.destacado);
}
