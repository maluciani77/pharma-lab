export type Linea = {
  slug: string;
  nombre: string;
  sumario: string;
  descripcion: string;
  publico: string;
  color: string;
};

export type Producto = {
  sku: string;
  slug: string;
  nombre: string;
  linea: string;
  presentacion: string;
  formato: string;
  activos: string[];
  descripcion: string;
  uso: string;
  precio: number;
  minimo: number;
  stock: "disponible" | "bajo" | "a-pedido";
  receta: boolean;
  destacado?: boolean;
};

export const lineas: Linea[] = [
  {
    slug: "dermatologia",
    nombre: "Dermatología",
    sumario: "Preparados magistrales para patología cutánea",
    descripcion:
      "Fórmulas elaboradas a partir de la prescripción del dermatólogo: despigmentantes, antiacné, antirrosácea y renovadores, en el vehículo y la concentración que cada paciente necesita.",
    publico: "Dermatólogos y médicos estéticos",
    color: "brand",
  },
  {
    slug: "dermocosmetica",
    nombre: "Dermocosmética",
    sumario: "Línea terminada para reventa en consultorio",
    descripcion:
      "Productos de uso cosmético listos para la venta en consultorio y centros de estética, con rótulo propio o marca blanca y documentación técnica completa.",
    publico: "Centros de estética, cosmiatras y marcas",
    color: "sand",
  },
  {
    slug: "tricologia",
    nombre: "Tricología",
    sumario: "Lociones y shampoos para patología capilar",
    descripcion:
      "Vehículos capilares de alta tolerancia para minoxidil, antiandrógenos y antiinflamatorios, con y sin alcohol, en loción, espuma y shampoo.",
    publico: "Tricólogos y dermatólogos",
    color: "brand",
  },
  {
    slug: "materias-primas",
    nombre: "Materias primas",
    sumario: "Activos y excipientes fraccionados",
    descripcion:
      "Provisión de activos, polímeros, tensioactivos y conservantes fraccionados con certificado de análisis por lote, para laboratorios, recetarios y plantas cosméticas.",
    publico: "Laboratorios, recetarios y plantas cosméticas",
    color: "ink",
  },
  {
    slug: "bases-vehiculos",
    nombre: "Bases y vehículos",
    sumario: "Semielaborados listos para incorporar activos",
    descripcion:
      "Bases desarrolladas y estabilizadas en nuestro laboratorio: geles, emulsiones, anhidras y lociones, con ficha técnica y rango de compatibilidad de cada una.",
    publico: "Farmacias magistrales y laboratorios",
    color: "ink",
  },
];

export const productos: Producto[] = [
  {
    sku: "PL-DRM-101",
    slug: "crema-despigmentante-triple",
    nombre: "Crema despigmentante triple",
    linea: "dermatologia",
    presentacion: "Pomo de aluminio 30 g",
    formato: "Crema",
    activos: ["Hidroquinona 4 %", "Tretinoína 0,05 %", "Fluocinolona 0,01 %"],
    descripcion:
      "Fórmula de referencia para melasma epidérmico, elaborada con metabisulfito y EDTA para retardar la oxidación, en envase con barrera a la luz.",
    uso: "Aplicar por la noche sobre la lesión, en capa fina. Fotoprotección diurna obligatoria.",
    precio: 18900,
    minimo: 1,
    stock: "disponible",
    receta: true,
    destacado: true,
  },
  {
    sku: "PL-DRM-118",
    slug: "gel-azelaico-15",
    nombre: "Gel de ácido azelaico 15 %",
    linea: "dermatologia",
    presentacion: "Pomo 50 g",
    formato: "Gel-crema oil free",
    activos: ["Ácido azelaico 15 %"],
    descripcion:
      "Activo micronizado dispersado en base oil free de tacto seco, con pH ajustado a 4,9. Apto para rosácea y acné en piel sensible.",
    uso: "Aplicar dos veces por día sobre la zona afectada.",
    precio: 15400,
    minimo: 1,
    stock: "disponible",
    receta: false,
    destacado: true,
  },
  {
    sku: "PL-DRM-124",
    slug: "serum-tranexamico-niacinamida",
    nombre: "Serum tranexámico + niacinamida",
    linea: "dermatologia",
    presentacion: "Frasco airless 30 ml",
    formato: "Serum acuoso",
    activos: ["Ácido tranexámico 5 %", "Niacinamida 4 %", "Ácido kójico 2 %"],
    descripcion:
      "Combinación despigmentante sin hidroquinona, indicada para melasma con componente vascular y para mantenimiento posterior a la fase intensiva.",
    uso: "Aplicar por la mañana antes del fotoprotector.",
    precio: 22700,
    minimo: 1,
    stock: "disponible",
    receta: false,
    destacado: true,
  },
  {
    sku: "PL-DRM-131",
    slug: "crema-cisteamina-5",
    nombre: "Crema de cisteamina 5 %",
    linea: "dermatologia",
    presentacion: "Pomo de aluminio 40 g",
    formato: "Crema anhidra",
    activos: ["Cisteamina clorhidrato 5 %"],
    descripcion:
      "Elaborada bajo atmósfera de nitrógeno en base anhidra con quelantes. Alternativa para melasma resistente a hidroquinona.",
    uso: "Aplicar 15 minutos por día sobre piel seca y retirar con agua. Requiere cadena de frío.",
    precio: 34500,
    minimo: 1,
    stock: "bajo",
    receta: false,
  },
  {
    sku: "PL-DRM-142",
    slug: "crema-ivermectina-1",
    nombre: "Crema de ivermectina 1 %",
    linea: "dermatologia",
    presentacion: "Pomo 30 g",
    formato: "Crema",
    activos: ["Ivermectina 1 %"],
    descripcion:
      "Base no comedogénica con ivermectina micronizada homogeneizada a alta cizalla, para rosácea pápulo-pustulosa y demodicosis.",
    uso: "Aplicar una vez por día, por la noche.",
    precio: 16800,
    minimo: 1,
    stock: "disponible",
    receta: true,
  },
  {
    sku: "PL-TRI-204",
    slug: "locion-minoxidil-5-finasteride",
    nombre: "Loción minoxidil 5 % + finasteride 0,1 %",
    linea: "tricologia",
    presentacion: "Frasco con gotero 60 ml",
    formato: "Loción hidroalcohólica",
    activos: ["Minoxidil 5 %", "Finasteride 0,1 %"],
    descripcion:
      "Fórmula tricológica combinada en vehículo con propilenglicol y transcutol, que mantiene ambos activos en solución sin precipitación.",
    uso: "Aplicar 1 ml por día sobre cuero cabelludo seco, con masaje suave.",
    precio: 21300,
    minimo: 1,
    stock: "disponible",
    receta: true,
    destacado: true,
  },
  {
    sku: "PL-TRI-211",
    slug: "espuma-minoxidil-5",
    nombre: "Espuma de minoxidil 5 %",
    linea: "tricologia",
    presentacion: "Aerosol 70 g",
    formato: "Espuma sin alcohol",
    activos: ["Minoxidil 5 %"],
    descripcion:
      "Vehículo en espuma libre de propilenglicol, indicado en pacientes con dermatitis de contacto a la loción convencional.",
    uso: "Aplicar media tapa por día sobre el área afectada.",
    precio: 24900,
    minimo: 1,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-TRI-219",
    slug: "shampoo-ketoconazol-2",
    nombre: "Shampoo de ketoconazol 2 %",
    linea: "tricologia",
    presentacion: "Frasco 200 ml",
    formato: "Shampoo",
    activos: ["Ketoconazol 2 %", "Piroctona olamina 0,5 %"],
    descripcion:
      "Base sulfate free de pH 5,5 con sistema antifúngico doble, para dermatitis seborreica y pitiriasis versicolor del cuero cabelludo.",
    uso: "Dos aplicaciones semanales, dejando actuar 3 a 5 minutos.",
    precio: 13200,
    minimo: 1,
    stock: "disponible",
    receta: true,
  },
  {
    sku: "PL-COS-302",
    slug: "serum-vitamina-c-thd-10",
    nombre: "Serum de vitamina C THD 10 %",
    linea: "dermocosmetica",
    presentacion: "Frasco airless 30 ml",
    formato: "Serum oleoso",
    activos: ["Tetraisopalmitato de ascorbilo 10 %", "Tocoferol 1 %", "Bakuchiol 0,5 %"],
    descripcion:
      "Antioxidante liposoluble de alta estabilidad, sin el pH ácido del ácido ascórbico puro. Apto para piel sensible y uso diurno.",
    uso: "Aplicar 3 gotas por la mañana sobre rostro limpio.",
    precio: 27600,
    minimo: 6,
    stock: "disponible",
    receta: false,
    destacado: true,
  },
  {
    sku: "PL-COS-310",
    slug: "crema-retinaldehido-005",
    nombre: "Crema de retinaldehído 0,05 %",
    linea: "dermocosmetica",
    presentacion: "Frasco airless 50 ml",
    formato: "Emulsión O/W",
    activos: ["Retinaldehído 0,05 %", "Niacinamida 4 %", "Ceramidas 2 %"],
    descripcion:
      "Retinoide cosmético de conversión directa con refuerzo de barrera, formulado en atmósfera inerte y envase airless opaco.",
    uso: "Aplicar por la noche, comenzando con tres aplicaciones semanales.",
    precio: 29800,
    minimo: 6,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-COS-318",
    slug: "peeling-mandelico-40",
    nombre: "Peeling de ácido mandélico 40 %",
    linea: "dermocosmetica",
    presentacion: "Frasco ámbar 60 ml + neutralizante 100 ml",
    formato: "Solución para consultorio",
    activos: ["Ácido mandélico 40 %"],
    descripcion:
      "Peeling superficial de penetración lenta, pensado para fototipos IV a VI y para acné en piel sensible. Se entrega con neutralizante y protocolo de aplicación.",
    uso: "Uso exclusivo profesional. Aplicar de 1 a 5 minutos según tolerancia y neutralizar.",
    precio: 31400,
    minimo: 1,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-COS-325",
    slug: "emulsion-urea-10-ceramidas",
    nombre: "Emulsión de urea 10 % + ceramidas",
    linea: "dermocosmetica",
    presentacion: "Pomo 200 ml",
    formato: "Emulsión O/W",
    activos: ["Urea 10 %", "Ceramidas 3 %", "Glicerina 8 %"],
    descripcion:
      "Hidratante corporal de uso diario para xerosis y piel atópica, con urea tamponada con ácido láctico para evitar hidrólisis.",
    uso: "Aplicar una o dos veces por día sobre piel seca.",
    precio: 14700,
    minimo: 6,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-MP-401",
    slug: "acido-azelaico-micronizado",
    nombre: "Ácido azelaico micronizado",
    linea: "materias-primas",
    presentacion: "Pote 500 g",
    formato: "Polvo micronizado",
    activos: ["Ácido azelaico 99,5 %"],
    descripcion:
      "Grado USP, micronizado a menos de 20 µm para facilitar la dispersión en vehículos de alta concentración. Con certificado de análisis por lote.",
    uso: "Uso exclusivo para elaboración. Consultar ficha técnica y hoja de seguridad.",
    precio: 68400,
    minimo: 1,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-MP-409",
    slug: "acido-tranexamico-polvo",
    nombre: "Ácido tranexámico",
    linea: "materias-primas",
    presentacion: "Pote 250 g",
    formato: "Polvo cristalino",
    activos: ["Ácido tranexámico 99,8 %"],
    descripcion: "Grado farmacéutico con certificado de análisis y trazabilidad de origen.",
    uso: "Uso exclusivo para elaboración.",
    precio: 92500,
    minimo: 1,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-MP-416",
    slug: "niacinamida-usp",
    nombre: "Niacinamida USP",
    linea: "materias-primas",
    presentacion: "Pote 1 kg",
    formato: "Polvo cristalino",
    activos: ["Niacinamida 99,9 %"],
    descripcion: "Grado USP, bajo contenido de ácido nicotínico libre para minimizar el flushing.",
    uso: "Uso exclusivo para elaboración.",
    precio: 47800,
    minimo: 1,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-MP-422",
    slug: "acido-hialuronico-bajo-pm",
    nombre: "Hialuronato de sodio bajo PM",
    linea: "materias-primas",
    presentacion: "Pote 100 g",
    formato: "Polvo",
    activos: ["Hialuronato de sodio (10–50 kDa)"],
    descripcion:
      "Fracción de bajo peso molecular para penetración epidérmica. Se recomienda combinar con fracción de alto PM.",
    uso: "Uso exclusivo para elaboración.",
    precio: 86200,
    minimo: 1,
    stock: "a-pedido",
    receta: false,
  },
  {
    sku: "PL-BAS-501",
    slug: "base-gel-crema-pl02",
    nombre: "Base gel-crema oil free PL-02",
    linea: "bases-vehiculos",
    presentacion: "Balde 1 kg",
    formato: "Semielaborado",
    activos: ["Vehículo pH 5,0"],
    descripcion:
      "Base de tacto seco libre de aceites y siliconas. Admite hasta 20 % de activos hidrosolubles sin perder estructura.",
    uso: "Incorporar activos en frío con agitación suave.",
    precio: 29400,
    minimo: 1,
    stock: "disponible",
    receta: false,
    destacado: true,
  },
  {
    sku: "PL-BAS-507",
    slug: "base-anhidra-pl07",
    nombre: "Base anhidra oclusiva PL-07",
    linea: "bases-vehiculos",
    presentacion: "Pote 500 g",
    formato: "Semielaborado",
    activos: ["Vehículo anhidro con quelantes"],
    descripcion:
      "Base libre de agua con EDTA y tocoferol, desarrollada para activos oxidables como cisteamina y retinoides.",
    uso: "Fundir a 60 °C e incorporar el activo durante el enfriamiento.",
    precio: 24100,
    minimo: 1,
    stock: "disponible",
    receta: false,
  },
  {
    sku: "PL-BAS-514",
    slug: "locion-capilar-pl11",
    nombre: "Loción capilar PL-11 sin alcohol",
    linea: "bases-vehiculos",
    presentacion: "Bidón 1 L",
    formato: "Semielaborado",
    activos: ["Vehículo hidroglicólico"],
    descripcion:
      "Vehículo capilar sin etanol con transcutol, que mantiene minoxidil en solución hasta el 7 % sin precipitación.",
    uso: "Incorporar el activo bajo agitación a 40 °C.",
    precio: 26800,
    minimo: 1,
    stock: "disponible",
    receta: false,
  },
];

export const getLinea = (slug: string) => lineas.find((l) => l.slug === slug);
export const getProducto = (slug: string) => productos.find((p) => p.slug === slug);
export const productosDestacados = productos.filter((p) => p.destacado);

export const precio = (n: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);
