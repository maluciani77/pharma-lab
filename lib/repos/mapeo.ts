/**
 * Traducción entre los enums de Postgres (guión_bajo) y los de la app (guión-medio),
 * más el mapeo de filas a los tipos que ya usan las páginas.
 */

import type { EstadoCert, EstadoPedido, Cuenta, Pedido, Solicitud } from "@/lib/data/portal";
import type { Producto, Linea } from "@/lib/data/productos";
import type { Activo, Grupo } from "@/lib/data/vademecum";
import type {
  ActivoRow,
  CertificadoRow,
  EstadoCertificacionDB,
  EstadoPedidoDB,
  LineaRow,
  PedidoItemRow,
  PedidoRow,
  ProductoRow,
  ProfesionalRow,
  VerificacionRow,
} from "@/lib/supabase/tipos";

export const aEstadoCert = (e: EstadoCertificacionDB): EstadoCert =>
  e === "en_revision" || e === "pendiente"
    ? "en-revision"
    : e === "verificado"
      ? "verificado"
      : e === "rechazado"
        ? "rechazado"
        : "vencido";

export const aEstadoCertDB = (e: EstadoCert): EstadoCertificacionDB =>
  e === "en-revision" ? "en_revision" : e;

export const aEstadoPedido = (e: EstadoPedidoDB): EstadoPedido =>
  e === "en_elaboracion"
    ? "en-elaboracion"
    : e === "control_calidad"
      ? "control-calidad"
      : e === "cancelado"
        ? "borrador"
        : e;

export const aEstadoPedidoDB = (e: EstadoPedido): EstadoPedidoDB =>
  e === "en-elaboracion" ? "en_elaboracion" : e === "control-calidad" ? "control_calidad" : e;

const etiquetaPerfil: Record<string, string> = {
  dermatologo: "Médico/a dermatólogo/a",
  medico: "Médico/a",
  cosmiatra: "Cosmiatra",
  farmacia: "Farmacia o recetario magistral",
  laboratorio: "Laboratorio cosmético",
};

const soloFecha = (iso: string | null) => (iso ? iso.slice(0, 10) : "");

export const aLinea = (r: LineaRow): Linea => ({
  slug: r.slug,
  nombre: r.nombre,
  sumario: r.sumario,
  descripcion: r.descripcion,
  publico: r.publico,
  color: "brand",
});

export const aProducto = (r: ProductoRow): Producto => ({
  sku: r.sku,
  slug: r.slug,
  nombre: r.nombre,
  linea: r.linea_slug,
  presentacion: r.presentacion,
  formato: r.formato,
  activos: r.activos,
  descripcion: r.descripcion,
  uso: r.uso,
  precio: Number(r.precio),
  minimo: r.minimo,
  stock: (r.stock === "bajo" || r.stock === "a-pedido" ? r.stock : "disponible") as Producto["stock"],
  receta: r.receta,
  destacado: r.destacado,
});

export const aActivo = (r: ActivoRow): Activo => ({
  slug: r.slug,
  nombre: r.nombre,
  sinonimos: r.sinonimos,
  grupo: r.grupo as Grupo,
  cas: r.cas ?? undefined,
  concentracion: r.concentracion,
  vehiculos: r.vehiculos,
  accion: r.accion,
  indicaciones: r.indicaciones,
  tecnica: r.tecnica,
  conservacion: r.conservacion,
  incompatibilidades: r.incompatibilidades,
  receta: r.receta,
  destacado: r.destacado,
});

export const aCuenta = (r: ProfesionalRow): Cuenta => ({
  id: r.id.slice(0, 8).toUpperCase(),
  nombre: `${r.nombre} ${r.apellido}`.trim(),
  profesion: etiquetaPerfil[r.perfil] ?? r.perfil,
  institucion: r.institucion ?? "—",
  matricula: r.matricula,
  especialidad: r.especialidad ?? etiquetaPerfil[r.perfil] ?? "",
  email: r.email,
  estadoCert: aEstadoCert(r.estado_cert),
  certVence: soloFecha(r.cert_vence),
  listaPrecios: r.lista_precios,
  descuento: r.descuento,
  condicionPago: r.condicion_pago,
  cuentaCorriente: Number(r.limite_cta_cte),
});

export const aPedido = (r: PedidoRow & { pedido_items: PedidoItemRow[] }): Pedido => ({
  id: r.id,
  fecha: soloFecha(r.creado),
  estado: aEstadoPedido(r.estado),
  paciente: r.paciente ?? undefined,
  items: (r.pedido_items ?? []).map((i) => ({
    sku: i.sku,
    nombre: i.nombre,
    detalle: i.detalle ?? "",
    cantidad: i.cantidad,
    unitario: Number(i.unitario),
  })),
  total: Number(r.total),
  entrega: r.entrega,
  lote: r.lote ?? undefined,
  observaciones: r.observaciones ?? undefined,
});

type CertConRelaciones = CertificadoRow & {
  profesionales: ProfesionalRow | null;
  verificaciones: VerificacionRow[] | null;
};

export const aSolicitud = (r: CertConRelaciones): Solicitud => {
  const p = r.profesionales;
  const kb = r.bytes > 1024 * 1024
    ? `${(r.bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(r.bytes / 1024)} KB`;

  return {
    id: `SOL-${r.id.slice(0, 4).toUpperCase()}`,
    certId: r.id,
    nombre: p ? `${p.nombre} ${p.apellido}`.trim() : "—",
    profesion: p ? (etiquetaPerfil[p.perfil] ?? p.perfil) : "—",
    matricula: p?.matricula ?? "—",
    jurisdiccion: p?.jurisdiccion ?? "—",
    institucion: p?.institucion ?? "No declara",
    email: p?.email ?? "—",
    recibida: soloFecha(r.creado),
    documento: `${r.nombre_archivo} · ${kb}`,
    estado: aEstadoCert(r.estado),
    verificacion: (r.verificaciones ?? []).map((v) => ({
      fuente: v.fuente,
      resultado: v.resultado,
      ok: v.ok,
    })),
  };
};
