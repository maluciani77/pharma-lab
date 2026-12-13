"use client";

import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_ANON_KEY, SUPABASE_URL, haySupabase } from "./config";
import type { Database } from "./tipos";

/**
 * Cliente de navegador. Devuelve null en modo demo para que quien lo use
 * pueda decidir el camino alternativo en vez de romper.
 */
export function clienteNavegador() {
  if (!haySupabase) return null;
  return createBrowserClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY);
}
