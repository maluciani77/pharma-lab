/**
 * Tipos de la base. Reflejan `supabase/schema.sql`.
 *
 * Cuando el proyecto esté creado conviene regenerarlos con:
 *   npx supabase gen types typescript --project-id <id> > lib/supabase/tipos.ts
 */

export type PerfilProfesional =
  | "dermatologo"
  | "medico"
  | "cosmiatra"
  | "farmacia"
  | "laboratorio";

export type EstadoCertificacionDB =
  | "pendiente"
  | "en_revision"
  | "verificado"
  | "rechazado"
  | "vencido";

export type EstadoPedidoDB =
  | "borrador"
  | "recibido"
  | "en_elaboracion"
  | "control_calidad"
  | "despachado"
  | "entregado"
  | "cancelado";

export type RolUsuario = "profesional" | "direccion_tecnica" | "admin";

export type ProfesionalRow = {
  id: string;
  rol: RolUsuario;
  nombre: string;
  apellido: string;
  perfil: PerfilProfesional;
  matricula: string;
  jurisdiccion: string;
  especialidad: string | null;
  institucion: string | null;
  cuit: string | null;
  telefono: string | null;
  email: string;
  estado_cert: EstadoCertificacionDB;
  cert_vence: string | null;
  lista_precios: string;
  descuento: number;
  condicion_pago: string;
  limite_cta_cte: number;
  creado: string;
  actualizado: string;
};

export type CertificadoRow = {
  id: string;
  profesional_id: string;
  tipo: string;
  storage_path: string;
  nombre_archivo: string;
  bytes: number;
  estado: EstadoCertificacionDB;
  vence: string | null;
  revisado_por: string | null;
  revisado_en: string | null;
  nota_interna: string | null;
  creado: string;
};

export type VerificacionRow = {
  id: string;
  certificado_id: string;
  fuente: string;
  resultado: string;
  ok: boolean;
  creado: string;
};

export type LineaRow = {
  slug: string;
  nombre: string;
  sumario: string;
  descripcion: string;
  publico: string;
  orden: number;
};

export type ProductoRow = {
  sku: string;
  slug: string;
  nombre: string;
  linea_slug: string;
  presentacion: string;
  formato: string;
  activos: string[];
  descripcion: string;
  uso: string;
  precio: number;
  minimo: number;
  stock: string;
  receta: boolean;
  destacado: boolean;
  activo: boolean;
};

export type ActivoRow = {
  slug: string;
  nombre: string;
  sinonimos: string[];
  grupo: string;
  cas: string | null;
  concentracion: string;
  vehiculos: string[];
  accion: string;
  indicaciones: string[];
  tecnica: string;
  conservacion: string;
  incompatibilidades: string;
  receta: boolean;
  destacado: boolean;
};

export type PedidoRow = {
  id: string;
  profesional_id: string;
  estado: EstadoPedidoDB;
  paciente: string | null;
  entrega: string;
  observaciones: string | null;
  lote: string | null;
  subtotal: number;
  total: number;
  receta_path: string | null;
  creado: string;
  actualizado: string;
};

export type PedidoItemRow = {
  id: string;
  pedido_id: string;
  sku: string;
  nombre: string;
  detalle: string | null;
  cantidad: number;
  unitario: number;
};

type SinRelaciones = { Relationships: [] };

export type PedidoEventoRow = {
  id: string;
  pedido_id: string;
  estado: EstadoPedidoDB;
  nota: string | null;
  por: string | null;
  creado: string;
};

export type Database = {
  public: {
    Tables: {
      profesionales: SinRelaciones & {
        Row: ProfesionalRow;
        Insert: Partial<ProfesionalRow> &
          Pick<ProfesionalRow, "id" | "nombre" | "apellido" | "perfil" | "matricula" | "jurisdiccion" | "email">;
        Update: Partial<ProfesionalRow>;
      };
      certificados: SinRelaciones & {
        Row: CertificadoRow;
        Insert: Partial<CertificadoRow> &
          Pick<CertificadoRow, "profesional_id" | "tipo" | "storage_path" | "nombre_archivo" | "bytes">;
        Update: Partial<CertificadoRow>;
      };
      verificaciones: SinRelaciones & {
        Row: VerificacionRow;
        Insert: Partial<VerificacionRow> & Pick<VerificacionRow, "certificado_id" | "fuente" | "resultado" | "ok">;
        Update: Partial<VerificacionRow>;
      };
      lineas: SinRelaciones & { Row: LineaRow; Insert: LineaRow; Update: Partial<LineaRow> };
      productos: SinRelaciones & { Row: ProductoRow; Insert: ProductoRow; Update: Partial<ProductoRow> };
      activos_vademecum: SinRelaciones & {
        Row: ActivoRow;
        Insert: ActivoRow;
        Update: Partial<ActivoRow>;
      };
      pedidos: SinRelaciones & {
        Row: PedidoRow;
        Insert: Partial<PedidoRow> & Pick<PedidoRow, "id" | "profesional_id" | "entrega">;
        Update: Partial<PedidoRow>;
      };
      pedido_items: SinRelaciones & {
        Row: PedidoItemRow;
        Insert: Omit<PedidoItemRow, "id"> & { id?: string };
        Update: Partial<PedidoItemRow>;
      };
      pedido_eventos: SinRelaciones & {
        Row: PedidoEventoRow;
        Insert: Partial<PedidoEventoRow> & Pick<PedidoEventoRow, "pedido_id" | "estado">;
        Update: Partial<PedidoEventoRow>;
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      es_staff: { Args: Record<string, never>; Returns: boolean };
      esta_verificado: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: {
      perfil_profesional: PerfilProfesional;
      estado_certificacion: EstadoCertificacionDB;
      estado_pedido: EstadoPedidoDB;
      rol_usuario: RolUsuario;
    };
    CompositeTypes: { [_ in never]: never };
  };
};
