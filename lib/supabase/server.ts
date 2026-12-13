import "server-only";

import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL, haySupabase } from "./config";
import type { Database, ProfesionalRow } from "./tipos";

/**
 * Cliente ligado a la sesión del usuario (cookies). Respeta las policies de RLS.
 * Devuelve null en modo demo.
 */
export async function clienteServidor() {
  if (!haySupabase) return null;
  const store = await cookies();

  return createServerClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (nuevas) => {
        try {
          nuevas.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Llamado desde un Server Component: el middleware ya refresca la sesión.
        }
      },
    },
  });
}

/**
 * Cliente con service role. Saltea RLS, así que solo se usa para el alta
 * (subir el certificado antes de que exista sesión confirmada). Nunca en el browser.
 */
export function clienteAdmin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!haySupabase || !key) return null;
  return createClient<Database>(SUPABASE_URL, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/** Perfil del usuario logueado, o null si no hay sesión (o estamos en demo). */
export async function perfilActual(): Promise<ProfesionalRow | null> {
  const sb = await clienteServidor();
  if (!sb) return null;

  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;

  const { data } = await sb.from("profesionales").select("*").eq("id", user.id).single();
  return data ?? null;
}

export async function esStaff() {
  const p = await perfilActual();
  return p?.rol === "direccion_tecnica" || p?.rol === "admin";
}
