import "server-only";

import { perfilActual } from "@/lib/supabase/server";
import { aCuenta } from "./mapeo";
import { cuenta as cuentaDemo, type Cuenta } from "@/lib/data/portal";

/**
 * Cuenta que ve el portal. Con sesión activa devuelve el perfil real;
 * sin Supabase o sin sesión, la cuenta de ejemplo (demo).
 */
export async function cuentaActual(): Promise<{ cuenta: Cuenta; demo: boolean }> {
  const perfil = await perfilActual();
  if (!perfil) return { cuenta: cuentaDemo, demo: true };
  return { cuenta: aCuenta(perfil), demo: false };
}
