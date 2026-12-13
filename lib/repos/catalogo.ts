import "server-only";

import { clienteServidor } from "@/lib/supabase/server";
import { aLinea, aProducto } from "./mapeo";
import {
  lineas as lineasDemo,
  productos as productosDemo,
  type Linea,
  type Producto,
} from "@/lib/data/productos";

export async function listarLineas(): Promise<Linea[]> {
  const sb = await clienteServidor();
  if (!sb) return lineasDemo;

  const { data, error } = await sb.from("lineas").select("*").order("orden");
  if (error || !data?.length) return lineasDemo;
  return data.map(aLinea);
}

export async function listarProductos(): Promise<Producto[]> {
  const sb = await clienteServidor();
  if (!sb) return productosDemo;

  const { data, error } = await sb
    .from("productos")
    .select("*")
    .eq("activo", true)
    .order("sku");
  if (error || !data?.length) return productosDemo;
  return data.map(aProducto);
}

export async function obtenerLinea(slug: string): Promise<Linea | undefined> {
  if (!slug) return undefined;
  return (await listarLineas()).find((l) => l.slug === slug);
}

export async function obtenerProducto(slug: string): Promise<Producto | undefined> {
  const sb = await clienteServidor();
  if (!sb) return productosDemo.find((p) => p.slug === slug);

  const { data, error } = await sb.from("productos").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) return productosDemo.find((p) => p.slug === slug);
  return aProducto(data);
}

export async function listarDestacados(): Promise<Producto[]> {
  return (await listarProductos()).filter((p) => p.destacado);
}
