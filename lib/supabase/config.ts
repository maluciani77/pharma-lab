/**
 * Configuración de Supabase.
 *
 * El proyecto arranca en MODO DEMO: si no hay credenciales, toda la app sigue
 * funcionando contra los datos de ejemplo de `lib/data/`. En cuanto se completan
 * las variables de `.env.local`, los repositorios de `lib/repos/` pasan a leer y
 * escribir contra la base real sin tocar ni una página.
 */

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** true cuando hay credenciales públicas cargadas. */
export const haySupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** Bucket privado donde viven los certificados de acreditación. */
export const BUCKET_CERTIFICADOS = "certificados";

export const MODO_DEMO_AVISO =
  "Modo demo: sin credenciales de Supabase, los datos son de ejemplo y no se guardan.";
