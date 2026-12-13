export type EstadoCert = "verificado" | "en-revision" | "vencido" | "rechazado";
export type EstadoPedido =
  | "borrador"
  | "recibido"
  | "en-elaboracion"
  | "control-calidad"
  | "despachado"
  | "entregado";

export type Cuenta = {
  id: string;
  nombre: string;
  profesion: string;
  institucion: string;
  matricula: string;
  especialidad: string;
  email: string;
  estadoCert: EstadoCert;
  certVence: string;
  listaPrecios: string;
  descuento: number;
  condicionPago: string;
  cuentaCorriente: number;
};

export const cuenta: Cuenta = {
  id: "PRO-02841",
  nombre: "Dra. Camila Benítez",
  profesion: "Médica dermatóloga",
  institucion: "Centro Dermatológico Palermo",
  matricula: "M.N. 142.886",
  especialidad: "Dermatología clínica y estética",
  email: "cbenitez@dermopalermo.com.ar",
  estadoCert: "verificado",
  certVence: "2027-04-30",
  listaPrecios: "Lista profesional B",
  descuento: 18,
  condicionPago: "Cuenta corriente a 30 días",
  cuentaCorriente: 184300,
};

export type LineaPedido = {
  sku: string;
  nombre: string;
  detalle: string;
  cantidad: number;
  unitario: number;
};

export type Pedido = {
  id: string;
  fecha: string;
  estado: EstadoPedido;
  paciente?: string;
  items: LineaPedido[];
  total: number;
  entrega: string;
  lote?: string;
  observaciones?: string;
};

export const pedidos: Pedido[] = [
  {
    id: "PED-24-1187",
    fecha: "2026-12-10",
    estado: "en-elaboracion",
    paciente: "M. A. Soler",
    items: [
      { sku: "PL-DRM-101", nombre: "Crema despigmentante triple", detalle: "30 g · pomo aluminio", cantidad: 2, unitario: 18900 },
      { sku: "PL-DRM-124", nombre: "Serum tranexámico + niacinamida", detalle: "30 ml · airless", cantidad: 1, unitario: 22700 },
    ],
    total: 60500,
    entrega: "Retiro en Av. Córdoba 2347",
    observaciones: "Rotular con indicación de uso nocturno.",
  },
  {
    id: "PED-24-1174",
    fecha: "2026-12-04",
    estado: "despachado",
    items: [
      { sku: "PL-COS-302", nombre: "Serum de vitamina C THD 10 %", detalle: "30 ml · airless", cantidad: 6, unitario: 27600 },
      { sku: "PL-COS-310", nombre: "Crema de retinaldehído 0,05 %", detalle: "50 ml · airless", cantidad: 6, unitario: 29800 },
    ],
    total: 344400,
    entrega: "Envío a consultorio · Andreani 17-4482-9910",
    lote: "L26-1142",
  },
  {
    id: "PED-24-1160",
    fecha: "2026-11-26",
    estado: "entregado",
    paciente: "J. Figueroa",
    items: [
      { sku: "PL-TRI-204", nombre: "Loción minoxidil 5 % + finasteride 0,1 %", detalle: "60 ml · gotero", cantidad: 3, unitario: 21300 },
    ],
    total: 63900,
    entrega: "Entregado el 28/11 · firma en recepción",
    lote: "L26-1098",
  },
  {
    id: "PED-24-1151",
    fecha: "2026-11-18",
    estado: "entregado",
    items: [
      { sku: "PL-BAS-501", nombre: "Base gel-crema oil free PL-02", detalle: "1 kg", cantidad: 4, unitario: 29400 },
      { sku: "PL-MP-416", nombre: "Niacinamida USP", detalle: "1 kg", cantidad: 1, unitario: 47800 },
    ],
    total: 165400,
    entrega: "Retiro en planta Pilar",
    lote: "L26-1041",
  },
];

export const estadoPedidoLabel: Record<EstadoPedido, string> = {
  borrador: "Borrador",
  recibido: "Recibido",
  "en-elaboracion": "En elaboración",
  "control-calidad": "Control de calidad",
  despachado: "Despachado",
  entregado: "Entregado",
};

export const flujoPedido: EstadoPedido[] = [
  "recibido",
  "en-elaboracion",
  "control-calidad",
  "despachado",
  "entregado",
];

/* ── Panel del laboratorio: solicitudes de alta pendientes de verificación ── */
export type Solicitud = {
  id: string;
  /** uuid real del certificado en la base; ausente en los datos de ejemplo. */
  certId?: string;
  nombre: string;
  profesion: string;
  matricula: string;
  jurisdiccion: string;
  institucion: string;
  email: string;
  recibida: string;
  documento: string;
  estado: EstadoCert;
  verificacion: { fuente: string; resultado: string; ok: boolean }[];
};

export const solicitudes: Solicitud[] = [
  {
    id: "SOL-7741",
    nombre: "Dr. Ignacio Lamas",
    profesion: "Médico dermatólogo",
    matricula: "M.N. 158.204",
    jurisdiccion: "CABA",
    institucion: "Hospital Italiano · consultorio privado",
    email: "ilamas@dermared.com.ar",
    recibida: "2026-12-11",
    documento: "matricula-lamas.pdf · 1,2 MB",
    estado: "en-revision",
    verificacion: [
      { fuente: "Registro Único de Profesionales (SISA)", resultado: "Matrícula activa", ok: true },
      { fuente: "Certificado de especialista", resultado: "Dermatología · vigente a 2029", ok: true },
      { fuente: "Constancia de inscripción AFIP", resultado: "Pendiente de carga", ok: false },
    ],
  },
  {
    id: "SOL-7738",
    nombre: "Lic. Rocío Vásquez",
    profesion: "Cosmiatra",
    matricula: "Mat. prov. 8.412",
    jurisdiccion: "Buenos Aires",
    institucion: "Estudio Piel · San Isidro",
    email: "rocio@estudiopiel.com",
    recibida: "2026-12-10",
    documento: "titulo-cosmiatria.pdf · 840 KB",
    estado: "en-revision",
    verificacion: [
      { fuente: "Título habilitante", resultado: "Legible y vigente", ok: true },
      { fuente: "Habilitación municipal del local", resultado: "Vence 03/2027", ok: true },
      { fuente: "Alcance de productos", resultado: "Solo línea dermocosmética", ok: true },
    ],
  },
  {
    id: "SOL-7729",
    nombre: "Laboratorio Nérida S.R.L.",
    profesion: "Laboratorio cosmético",
    matricula: "Leg. ANMAT 51.903",
    jurisdiccion: "Córdoba",
    institucion: "Planta en Río Cuarto",
    email: "compras@nerida.com.ar",
    recibida: "2026-12-08",
    documento: "habilitacion-anmat.pdf · 2,4 MB",
    estado: "verificado",
    verificacion: [
      { fuente: "Habilitación ANMAT", resultado: "Vigente · elaboración cosmética", ok: true },
      { fuente: "Director técnico declarado", resultado: "Farm. L. Ferreyra · M.P. 9.112", ok: true },
      { fuente: "Alcance de productos", resultado: "Materias primas y semielaborados", ok: true },
    ],
  },
  {
    id: "SOL-7715",
    nombre: "Sr. Damián Ortiz",
    profesion: "Sin acreditar",
    matricula: "—",
    jurisdiccion: "CABA",
    institucion: "No declara",
    email: "damianortiz88@gmail.com",
    recibida: "2026-12-05",
    documento: "foto-dni.jpg · 310 KB",
    estado: "rechazado",
    verificacion: [
      { fuente: "Documento presentado", resultado: "DNI, no acredita profesión", ok: false },
      { fuente: "Matrícula declarada", resultado: "No informa", ok: false },
      { fuente: "Resolución", resultado: "Rechazado · venta exclusiva a profesionales", ok: false },
    ],
  },
];

export const estadoCertLabel: Record<EstadoCert, string> = {
  verificado: "Verificado",
  "en-revision": "En revisión",
  vencido: "Vencido",
  rechazado: "Rechazado",
};

export const metricasLab = [
  { label: "Solicitudes por revisar", valor: "7", nota: "2 ingresadas hoy" },
  { label: "Pedidos en elaboración", valor: "23", nota: "4 con vencimiento hoy" },
  { label: "Lotes en control", valor: "9", nota: "3 esperando HPLC" },
  { label: "Certificados por vencer", valor: "12", nota: "próximos 60 días" },
];
