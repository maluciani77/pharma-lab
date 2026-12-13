/**
 * Genera supabase/seed.sql a partir de los datos de `lib/data/`.
 * Así el catálogo y el vademécum tienen una sola fuente de verdad.
 *
 *   npm run seed
 */
import { writeFileSync } from "node:fs";
import { lineas, productos } from "../lib/data/productos.ts";
import { vademecum } from "../lib/data/vademecum.ts";

const txt = (v: string | null | undefined) =>
  v === null || v === undefined ? "null" : `'${v.replace(/'/g, "''")}'`;

const arr = (v: string[]) =>
  v.length ? `ARRAY[${v.map((x) => txt(x)).join(", ")}]::text[]` : "'{}'::text[]";

const bool = (v: boolean | undefined) => (v ? "true" : "false");

const partes: string[] = [
  "-- ════════════════════════════════════════════════════════════════",
  "--  PharmaLab — datos del catálogo y del vademécum",
  "--  GENERADO AUTOMÁTICAMENTE por scripts/generar-seed.ts — no editar a mano.",
  "--  Correr después de schema.sql. Es idempotente: se puede repetir.",
  "-- ════════════════════════════════════════════════════════════════",
  "",
  "-- ── Líneas ──",
];

lineas.forEach((l, i) => {
  partes.push(
    `insert into public.lineas (slug, nombre, sumario, descripcion, publico, orden) values (` +
      `${txt(l.slug)}, ${txt(l.nombre)}, ${txt(l.sumario)}, ${txt(l.descripcion)}, ${txt(l.publico)}, ${i}) ` +
      `on conflict (slug) do update set nombre = excluded.nombre, sumario = excluded.sumario, ` +
      `descripcion = excluded.descripcion, publico = excluded.publico, orden = excluded.orden;`,
  );
});

partes.push("", "-- ── Productos ──");
productos.forEach((p) => {
  partes.push(
    `insert into public.productos (sku, slug, nombre, linea_slug, presentacion, formato, activos, ` +
      `descripcion, uso, precio, minimo, stock, receta, destacado, activo) values (` +
      `${txt(p.sku)}, ${txt(p.slug)}, ${txt(p.nombre)}, ${txt(p.linea)}, ${txt(p.presentacion)}, ` +
      `${txt(p.formato)}, ${arr(p.activos)}, ${txt(p.descripcion)}, ${txt(p.uso)}, ${p.precio}, ` +
      `${p.minimo}, ${txt(p.stock)}, ${bool(p.receta)}, ${bool(p.destacado)}, true) ` +
      `on conflict (sku) do update set nombre = excluded.nombre, linea_slug = excluded.linea_slug, ` +
      `presentacion = excluded.presentacion, formato = excluded.formato, activos = excluded.activos, ` +
      `descripcion = excluded.descripcion, uso = excluded.uso, precio = excluded.precio, ` +
      `minimo = excluded.minimo, stock = excluded.stock, receta = excluded.receta, ` +
      `destacado = excluded.destacado;`,
  );
});

partes.push("", "-- ── Vademécum ──");
vademecum.forEach((a) => {
  partes.push(
    `insert into public.activos_vademecum (slug, nombre, sinonimos, grupo, cas, concentracion, ` +
      `vehiculos, accion, indicaciones, tecnica, conservacion, incompatibilidades, receta, destacado) values (` +
      `${txt(a.slug)}, ${txt(a.nombre)}, ${arr(a.sinonimos)}, ${txt(a.grupo)}, ${txt(a.cas)}, ` +
      `${txt(a.concentracion)}, ${arr(a.vehiculos)}, ${txt(a.accion)}, ${arr(a.indicaciones)}, ` +
      `${txt(a.tecnica)}, ${txt(a.conservacion)}, ${txt(a.incompatibilidades)}, ${bool(a.receta)}, ` +
      `${bool(a.destacado)}) ` +
      `on conflict (slug) do update set nombre = excluded.nombre, sinonimos = excluded.sinonimos, ` +
      `grupo = excluded.grupo, cas = excluded.cas, concentracion = excluded.concentracion, ` +
      `vehiculos = excluded.vehiculos, accion = excluded.accion, indicaciones = excluded.indicaciones, ` +
      `tecnica = excluded.tecnica, conservacion = excluded.conservacion, ` +
      `incompatibilidades = excluded.incompatibilidades, receta = excluded.receta, ` +
      `destacado = excluded.destacado;`,
  );
});

partes.push("");
writeFileSync("supabase/seed.sql", partes.join("\n"), "utf8");
console.log(
  `supabase/seed.sql generado · ${lineas.length} líneas, ${productos.length} productos, ${vademecum.length} activos`,
);
