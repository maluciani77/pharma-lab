export const empresa = {
  nombre: "PharmaLab",
  nombreLargo: "PharmaLab — Farmacia Magistral & Laboratorio Dermocosmético",
  claim: "Formulación magistral de precisión para dermatología y cosmética",
  descripcion:
    "Elaboramos preparados magistrales y desarrollos dermocosméticos a medida, con control analítico de cada lote y trazabilidad completa desde la materia prima hasta la entrega.",
  fundacion: 1987,
  habilitacion: "Disp. ANMAT 2819/22 — Legajo N.º 48.112",
  direccoria: "Dra. Valentina Iriarte — M.N. 14.882, Farmacéutica Directora Técnica",
  direccion: "Av. Córdoba 2347, C1120 CABA, Argentina",
  planta: "Planta de elaboración: Parque Industrial Pilar, Colectora Este 1250, Pilar, Buenos Aires",
  telefono: "+54 11 4963-8800",
  whatsapp: "+54 9 11 6241-8800",
  emailGeneral: "contacto@pharmalab.com.ar",
  emailLab: "laboratorio@pharmalab.com.ar",
  emailProfesionales: "profesionales@pharmalab.com.ar",
  horarios: "Lunes a viernes de 8:30 a 18:30 · Sábados de 9 a 13",
  cuit: "30-68421975-4",
} as const;

export const indicadores = [
  { valor: "38", sufijo: " años", detalle: "elaborando fórmulas magistrales" },
  { valor: "1.240", sufijo: "", detalle: "profesionales prescriptores activos" },
  { valor: "312", sufijo: "", detalle: "activos y vehículos en vademécum" },
  { valor: "100", sufijo: "%", detalle: "de los lotes con control analítico" },
];

export const certificaciones = [
  {
    sigla: "GMP",
    titulo: "Buenas Prácticas de Elaboración",
    detalle:
      "Planta auditada bajo lineamientos GMP para elaboración de preparados magistrales y semielaborados dermocosméticos.",
  },
  {
    sigla: "ISO 9001",
    titulo: "Gestión de la calidad",
    detalle:
      "Sistema de gestión certificado, con procedimientos documentados para cada etapa del proceso productivo.",
  },
  {
    sigla: "ANMAT",
    titulo: "Habilitación nacional",
    detalle:
      "Establecimiento habilitado por la Administración Nacional de Medicamentos, Alimentos y Tecnología Médica.",
  },
  {
    sigla: "USP/NF",
    titulo: "Estándares farmacopeicos",
    detalle:
      "Materias primas con certificado de análisis y especificaciones según USP, NF y Farmacopea Argentina.",
  },
];

export const capacidades = [
  {
    numero: "01",
    titulo: "Formulación magistral",
    resumen:
      "Preparados individualizados a partir de la prescripción: concentración, vehículo y volumen definidos por el profesional.",
    puntos: [
      "Más de 300 activos disponibles en vademécum",
      "Elaboración en 24 a 72 h según complejidad",
      "Rotulado con lote, vencimiento y conservación",
    ],
  },
  {
    numero: "02",
    titulo: "Desarrollo privado (marca blanca)",
    resumen:
      "Diseñamos y producimos líneas dermocosméticas completas para consultorios, clínicas y marcas de cosmética.",
    puntos: [
      "Desde 150 unidades por presentación",
      "Diseño de fórmula, estabilidad y packaging",
      "Documentación técnica y legajo de producto",
    ],
  },
  {
    numero: "03",
    titulo: "Materias primas y semielaborados",
    resumen:
      "Provisión de activos, bases y vehículos fraccionados con certificado de análisis para laboratorios y recetarios.",
    puntos: [
      "Fraccionado desde 100 g",
      "Certificado de análisis por lote",
      "Cadena de frío cuando el activo lo requiere",
    ],
  },
  {
    numero: "04",
    titulo: "Control de calidad analítico",
    resumen:
      "Laboratorio propio de fisicoquímica y microbiología: cada lote se libera con protocolo firmado.",
    puntos: [
      "Valoración de activo por HPLC",
      "Recuento microbiano y challenge test",
      "Estudios de estabilidad acelerada",
    ],
  },
];
