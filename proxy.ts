import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { SUPABASE_ANON_KEY, SUPABASE_URL, haySupabase } from "@/lib/supabase/config";

/** Rutas del portal abiertas sin sesión. */
const PUBLICAS = ["/portal/login", "/portal/registro"];

export async function proxy(req: NextRequest) {
  // Modo demo: sin credenciales no hay sesión que proteger.
  if (!haySupabase) return NextResponse.next();

  let res = NextResponse.next({ request: req });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (nuevas) => {
        nuevas.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        nuevas.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });

  // getUser() revalida el token contra Supabase y refresca la cookie.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const ruta = req.nextUrl.pathname;
  const esPublica = PUBLICAS.some((p) => ruta.startsWith(p));

  if (!user && !esPublica) {
    const destino = req.nextUrl.clone();
    destino.pathname = "/portal/login";
    destino.searchParams.set("volver", ruta);
    return NextResponse.redirect(destino);
  }

  // Ya logueado: no tiene sentido volver a login o registro.
  if (user && esPublica) {
    const destino = req.nextUrl.clone();
    destino.pathname = "/portal";
    destino.search = "";
    return NextResponse.redirect(destino);
  }

  return res;
}

export const config = {
  matcher: ["/portal/:path*", "/lab/:path*"],
};
