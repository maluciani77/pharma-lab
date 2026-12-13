"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ingresar, type Resultado } from "@/app/portal/acciones";
import { Field, Input } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

export function LoginForm({ volver, demo }: { volver: string; demo: boolean }) {
  const [estado, accion, enviando] = useActionState<Resultado | null, FormData>(ingresar, null);

  return (
    <>
      <form action={accion} className="mt-9 space-y-5">
        <input type="hidden" name="volver" value={volver} />

        <Field label="Correo electrónico" id="email">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nombre@consultorio.com"
          />
        </Field>

        <Field label="Contraseña" id="pass">
          <Input
            id="pass"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
          />
        </Field>

        {estado?.mensaje && !estado.ok && (
          <p
            role="alert"
            className="border-l-2 border-signal-stop bg-signal-stop-soft px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-800"
          >
            {estado.mensaje}
          </p>
        )}

        <div className="flex items-center justify-between gap-4 pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-[0.8125rem] text-ink-600">
            <input type="checkbox" name="recordar" className="size-3.5 accent-brand-600" />
            Mantener la sesión iniciada
          </label>
          <Link href="/contacto" className="text-[0.8125rem] text-brand-700 hover:underline">
            Olvidé mi contraseña
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={enviando}>
          {enviando ? "Ingresando…" : "Ingresar"}
        </Button>
      </form>

      {demo && (
        <div className="mt-8 border border-dashed border-brand-500/35 bg-brand-50 px-5 py-4">
          <p className="text-[0.8125rem] leading-relaxed text-ink-700">
            <span className="font-medium text-brand-700">Modo demo.</span> Todavía no hay
            credenciales de Supabase cargadas, así que el botón entra directo al portal con la
            cuenta de ejemplo de la Dra. Benítez.
          </p>
        </div>
      )}
    </>
  );
}
