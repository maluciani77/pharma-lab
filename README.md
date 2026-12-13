# PharmaLab

Sitio público y portal B2B para una farmacia magistral con división de laboratorio
dermocosmético. Los profesionales (dermatólogos, cosmiatras, farmacias y laboratorios)
abren una cuenta, acreditan su matrícula o habilitación, y una vez verificados por la
dirección técnica hacen pedidos en línea con su lista de precios.

> [!IMPORTANT]
> **Proyecto en desarrollo, con datos de ejemplo.** Los datos de la empresa que ves en
> `lib/data/empresa.ts` —habilitación ANMAT, matrícula de la directora técnica, CUIT,
> direcciones— son **ficticios**, puestos como relleno mientras se arma el sitio.
> No representan a ninguna farmacia real ni a ninguna habilitación vigente.
> Hay que reemplazarlos por los del cliente antes de publicar.

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **React 19** · **TypeScript**
- **Tailwind CSS 4** — tokens de diseño en `app/globals.css`
- **Supabase** — auth, base de datos y storage privado de certificados

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
npm run seed    # regenera supabase/seed.sql desde lib/data/
```

## Modo demo

Sin credenciales de Supabase el proyecto **arranca igual**: los repositorios de
`lib/repos/` devuelven los datos de ejemplo de `lib/data/`, `/portal` y `/lab` quedan
abiertos, y el login entra directo con la cuenta de la Dra. Benítez. El portal muestra
un cartel "Modo demo" para que no haya confusión.

En cuanto `.env.local` tiene las claves, los mismos repositorios pasan a leer y escribir
contra la base real. **Ninguna página cambia.**

## Poner Supabase a andar

1. Crear el proyecto en [supabase.com](https://supabase.com).
2. SQL Editor → correr **en este orden**:
   - `supabase/schema.sql` — tablas, enums, RLS y el trigger de alta
   - `supabase/storage.sql` — bucket privado `certificados` y sus policies
   - `supabase/seed.sql` — catálogo, líneas y vademécum
3. `cp .env.example .env.local` y completar las tres claves (Project Settings → API).
4. Authentication → Providers → Email: para probar rápido, **desactivar "Confirm email"**.
   Si queda activa, el alta funciona igual (el certificado se sube con la service role key),
   pero el profesional tiene que confirmar el correo antes de poder ingresar.
5. `npm run dev` y abrir `/portal/registro`.

### Habilitar a alguien como dirección técnica

El panel `/lab` solo lo ve quien tenga rol `direccion_tecnica` o `admin`. Después de
registrar ese usuario, en el SQL Editor:

```sql
update public.profesionales
set rol = 'direccion_tecnica', estado_cert = 'verificado'
where email = 'direccion.tecnica@pharmalab.com.ar';
```

## Cómo está organizado

```
app/
  (site)/          sitio público
  portal/          login, registro y portal profesional
  lab/             panel de la dirección técnica
  portal/acciones.ts            ingresar, salir, registrarProfesional
  portal/(app)/acciones.ts      enviarPedido
  lab/acciones.ts               resolverAcreditacion
lib/
  data/            datos de ejemplo (fuente del seed)
  repos/           acceso a datos: Supabase si hay credenciales, demo si no
  supabase/        clientes, tipos de la base y config
proxy.ts           protege /portal y /lab, refresca la sesión
supabase/          schema.sql · storage.sql · seed.sql
scripts/           generar-seed.ts
```

La regla: **las páginas nunca hablan con Supabase directamente**, siempre pasan por
`lib/repos/`. Ahí vive la decisión entre base real y datos de ejemplo.

## Mapa de rutas

### Sitio público

| Ruta | Qué es |
|---|---|
| `/` | Home: hero con rótulo de lote, líneas, capacidades, vademécum, proceso, calidad |
| `/laboratorio` | Planta, áreas, tabla de controles de calidad, certificaciones |
| `/productos` | Catálogo con buscador y filtro por línea (`?linea=slug`) |
| `/productos/[slug]` | Ficha: composición, modo de uso, panel de pedido, monografías vinculadas |
| `/vademecum` | 27 activos, filtro por grupo y búsqueda por CAS, sinónimo o indicación |
| `/vademecum/[slug]` | Monografía: acción, técnica, estabilidad, incompatibilidades |
| `/profesionales` | Documentación por perfil, proceso de acreditación, condiciones |
| `/contacto` | Formulario y canales por área |

### Portal profesional

| Ruta | Qué es |
|---|---|
| `/portal/login` | Ingreso con correo y contraseña |
| `/portal/registro` | Alta en 4 pasos: perfil → datos → **carga del certificado** → confirmación |
| `/portal` | Inicio: estado de acreditación, cuenta corriente, últimos pedidos |
| `/portal/catalogo` | Catálogo con precio profesional y armado del pedido |
| `/portal/pedidos` · `/portal/pedidos/[id]` | Pedidos y detalle con línea de tiempo |
| `/portal/cuenta` | Datos, condiciones comerciales y estado del certificado |

### Panel del laboratorio

| Ruta | Qué es |
|---|---|
| `/lab` | **Cola de verificación**: documento presentado, controles, aprobar o rechazar |
| `/lab/pedidos` | Cola de producción por etapa |

## Seguridad

- **RLS en todas las tablas.** Un profesional ve solo lo suyo; el catálogo y el vademécum
  son de lectura pública para que Google los indexe.
- **No puede auto-habilitarse**: la policy de `update` sobre `profesionales` bloquea que
  cambie su propio `rol`, `estado_cert` o `descuento`.
- **No puede pedir sin estar verificado**: `crea pedidos si esta verificado` exige
  `estado_cert = 'verificado'`.
- **Certificados en bucket privado**, bajo una carpeta por usuario. Solo el dueño y la
  dirección técnica los leen. No hay policy de borrado: la documentación queda de respaldo.
- `proxy.ts` refresca la sesión y manda a login a quien no la tenga; el rol de staff se
  chequea en el layout de `/lab`.

## Qué falta

- Reemplazar los datos de la empresa (dirección, CUIT, habilitación ANMAT, matrícula de la
  DT) en `lib/data/empresa.ts` — hoy son de ejemplo.
- Adjuntar la prescripción en el pedido (el campo `receta_path` ya está en la tabla).
- Correos transaccionales: alta aprobada, pedido recibido, cambio de estado.
- Transiciones de estado del pedido desde `/lab/pedidos` (hoy la cola es de lectura).
- Facturación y descarga real de remitos y certificados de análisis.

## Publicar

El build de producción corre con **webpack**, no con Turbopack:

```json
"build": "next build --webpack"
```

No es un capricho. En hosting compartido viejo (Hostinger, por ejemplo) el binario
nativo de SWC no carga porque la glibc del servidor es anterior a la 2.29, Next cae a
WebAssembly y **Turbopack no funciona sin binario nativo**. Webpack sí. Por la misma
razón la config es `next.config.mjs` y no `.ts`: compilar una config en TypeScript
también necesita SWC.

Tailwind va por **PostCSS** (`postcss.config.mjs`), no por `@tailwindcss/turbopack`,
que solo sirve con Turbopack. Así el mismo CSS sale igual en `dev` (Turbopack) y en el
build (webpack).

Si algún día el proyecto se muda a un hosting con Node moderno, se puede volver a
Turbopack sacando `--webpack`.

### Vista previa

Está desplegado en `pharmalab.maxiluciani.dev.ar`, en modo demo y con `noindex`.
Ojo: el dominio tiene un **wildcard DNS** (`*.maxiluciani.dev.ar` → `iz.ar`) que se
come cualquier subdominio. Para que el subdominio resuelva al hosting hace falta un
registro A explícito que le gane al wildcard:

```
Tipo: A    Nombre: pharmalab    Valor: 195.35.39.108
```

Recién con eso Hostinger emite el certificado SSL.

### Antes de salir en serio

- Reemplazar los datos de `lib/data/empresa.ts` por los reales del cliente.
- `NEXT_PUBLIC_INDEXABLE=true` para que deje de estar en `noindex`.
- Node 22 o superior: el SDK de Supabase ya no soporta Node 20.

## Diseño

Tokens en el bloque `@theme` de `app/globals.css`:

- **ink** — azul petróleo casi negro, texto y superficies oscuras
- **brand** — verde esmeralda clínico, color principal
- **sand** — acento cálido para sellos, calidad y avisos
- **signal** — ok / wait / stop para estados de pedido y certificación

Tipografías: **Newsreader** (titulares), **Inter** (interfaz), **Geist Mono** (SKU, lotes,
concentraciones y precios).
