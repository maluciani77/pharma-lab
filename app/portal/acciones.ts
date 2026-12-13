"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { clienteServidor, clienteAdmin } from "@/lib/supabase/server";
import { BUCKET_CERTIFICADOS, haySupabase } from "@/lib/supabase/config";
import type { PerfilProfesional } from "@/lib/supabase/tipos";

export type Resultado = { ok: boolean; mensaje?: string; solicitud?: string };

const texto = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

const documentoDe: Record<PerfilProfesional, string> = {
  dermatologo: "Matrícula profesional",
  medico: "Matrícula profesional",
  cosmiatra: "Título habilitante",
  farmacia: "Habilitación del establecimiento",
  laboratorio: "Legajo ANMAT de elaboración",
};

/* ──────────────────────────── Ingreso ──────────────────────────── */

export async function ingresar(_previo: Resultado | null, form: FormData): Promise<Resultado> {
  const email = texto(form, "email");
  const password = String(form.get("password") ?? "");
  const volver = texto(form, "volver") || "/portal";

  if (!haySupabase) redirect(volver); // demo: entra directo

  if (!email || !password) {
    return { ok: false, mensaje: "Completá el correo y la contraseña." };
  }

  const sb = await clienteServidor();
  if (!sb) return { ok: false, mensaje: "Supabase no está configurado." };

  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    return {
      ok: false,
      mensaje:
        error.message === "Invalid login credentials"
          ? "Correo o contraseña incorrectos."
          : error.message,
    };
  }

  revalidatePath("/portal", "layout");
  redirect(volver);
}

export async function salir() {
  const sb = await clienteServidor();
  if (sb) await sb.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

/* ─────────────────────────── Alta profesional ─────────────────────────── */

export async function registrarProfesional(
  _previo: Resultado | null,
  form: FormData,
): Promise<Resultado> {
  const email = texto(form, "email");
  const password = String(form.get("password") ?? "");
  const perfil = texto(form, "perfil") as PerfilProfesional;
  const archivo = form.get("certificado");

  if (!haySupabase) {
    // Demo: no persistimos nada, pero devolvemos un número para cerrar el flujo.
    return { ok: true, solicitud: "SOL-DEMO", mensaje: "Modo demo: la solicitud no se guardó." };
  }
  if (!email || password.length < 8) {
    return { ok: false, mensaje: "Hace falta un correo válido y una contraseña de 8 caracteres o más." };
  }
  if (!(archivo instanceof File) || archivo.size === 0) {
    return { ok: false, mensaje: "Adjuntá el certificado que acredita tu profesión." };
  }
  if (archivo.size > 10 * 1024 * 1024) {
    return { ok: false, mensaje: "El archivo supera los 10 MB." };
  }

  const sb = await clienteServidor();
  if (!sb) return { ok: false, mensaje: "Supabase no está configurado." };

  // 1. Alta del usuario. El trigger on_auth_user_created crea la fila en profesionales.
  const { data: alta, error: errAlta } = await sb.auth.signUp({
    email,
    password,
    options: {
      data: {
        nombre: texto(form, "nombre"),
        apellido: texto(form, "apellido"),
        perfil,
        matricula: texto(form, "matricula"),
        jurisdiccion: texto(form, "jurisdiccion"),
      },
    },
  });

  if (errAlta) {
    return {
      ok: false,
      mensaje:
        errAlta.message.includes("already registered")
          ? "Ya existe una cuenta con ese correo. Probá ingresar."
          : errAlta.message,
    };
  }

  const usuarioId = alta.user?.id;
  if (!usuarioId) return { ok: false, mensaje: "No se pudo crear la cuenta." };

  // 2. Datos de contacto que no viajan en el metadata del signUp.
  const escritor = clienteAdmin() ?? sb;
  await escritor
    .from("profesionales")
    .update({
      institucion: texto(form, "institucion") || null,
      cuit: texto(form, "cuit") || null,
      telefono: texto(form, "telefono") || null,
      estado_cert: "en_revision",
    })
    .eq("id", usuarioId);

  // 3. El certificado va a un bucket privado, bajo la carpeta del usuario.
  const extension = archivo.name.split(".").pop()?.toLowerCase() ?? "pdf";
  const ruta = `${usuarioId}/${randomUUID()}.${extension}`;

  const { error: errSubida } = await escritor.storage
    .from(BUCKET_CERTIFICADOS)
    .upload(ruta, archivo, { contentType: archivo.type, upsert: false });

  if (errSubida) {
    return {
      ok: false,
      mensaje: `La cuenta se creó pero el certificado no se pudo subir (${errSubida.message}). Entrá al portal y cargalo desde Mi cuenta.`,
    };
  }

  // 4. Fila del certificado + controles iniciales para la cola de la dirección técnica.
  const { data: cert, error: errCert } = await escritor
    .from("certificados")
    .insert({
      profesional_id: usuarioId,
      tipo: documentoDe[perfil] ?? "Documentación profesional",
      storage_path: ruta,
      nombre_archivo: archivo.name,
      bytes: archivo.size,
      estado: "en_revision",
    })
    .select("id")
    .single();

  if (errCert) return { ok: false, mensaje: errCert.message };

  await escritor.from("verificaciones").insert([
    { certificado_id: cert.id, fuente: "Documento presentado", resultado: "Recibido y legible", ok: true },
    {
      certificado_id: cert.id,
      fuente: "Registro Único de Profesionales (SISA)",
      resultado: "Pendiente de cotejo",
      ok: false,
    },
    {
      certificado_id: cert.id,
      fuente: "Vigencia del documento",
      resultado: "Pendiente de revisión",
      ok: false,
    },
  ]);

  revalidatePath("/lab");
  return { ok: true, solicitud: `SOL-${cert.id.slice(0, 4).toUpperCase()}` };
}
