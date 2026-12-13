"use client";

import { useState, useTransition } from "react";
import { resolverAcreditacion } from "@/app/lab/acciones";
import { Badge } from "@/components/ui/Badge";
import { Textarea } from "@/components/ui/Field";
import { estadoCertLabel, type Solicitud, type EstadoCert } from "@/lib/data/portal";

const tono: Record<EstadoCert, "ok" | "wait" | "stop" | "neutral"> = {
  verificado: "ok",
  "en-revision": "wait",
  rechazado: "stop",
  vencido: "neutral",
};

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short" }).format(
    new Date(iso + "T12:00:00"),
  );

export function ColaVerificacion({ solicitudes }: { solicitudes: Solicitud[] }) {
  const [sel, setSel] = useState(solicitudes[0]);
  const [resuelta, setResuelta] = useState<Record<string, EstadoCert>>({});
  const [nota, setNota] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pendiendo, iniciar] = useTransition();

  const resolver = (estado: Extract<EstadoCert, "verificado" | "rechazado">) => {
    setError(null);
    iniciar(async () => {
      const r = await resolverAcreditacion({ certId: sel.certId, estado, nota });
      if (r.ok) {
        setResuelta((prev) => ({ ...prev, [sel.id]: estado }));
        setNota("");
      } else {
        setError(r.error ?? "No se pudo registrar la resolución.");
      }
    });
  };

  const estadoDe = (s: Solicitud) => resuelta[s.id] ?? s.estado;
  const actual = estadoDe(sel);
  const pendiente = actual === "en-revision";

  return (
    <div className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 lg:grid-cols-[22rem_1fr]">
      {/* ── Cola ── */}
      <ul className="divide-y divide-ink-900/[0.08] bg-white">
        {solicitudes.map((s) => {
          const e = estadoDe(s);
          return (
            <li key={s.id}>
              <button
                onClick={() => setSel(s)}
                className={`w-full px-5 py-4 text-left transition-colors ${
                  sel.id === s.id ? "bg-brand-50" : "hover:bg-paper"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[0.875rem] font-medium text-ink-900">{s.nombre}</p>
                    <p className="mt-0.5 truncate text-[0.75rem] text-ink-500">{s.profesion}</p>
                  </div>
                  <Badge tone={tono[e]}>{estadoCertLabel[e]}</Badge>
                </div>
                <p className="mt-2 flex items-center gap-2 font-mono text-[0.6875rem] text-ink-400">
                  {s.id} <span className="text-ink-300">·</span> {fecha(s.recibida)}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      {/* ── Detalle ── */}
      <div className="bg-white p-7 lg:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.75rem] text-ink-400">{sel.id}</p>
            <h2 className="mt-2 text-[1.5rem] leading-tight text-ink-900">{sel.nombre}</h2>
            <p className="mt-1.5 text-[0.875rem] text-ink-600">
              {sel.profesion} · {sel.institucion}
            </p>
          </div>
          <Badge tone={tono[actual]}>{estadoCertLabel[actual]}</Badge>
        </div>

        <dl className="mt-7 grid gap-x-10 gap-y-4 border-y border-ink-900/10 py-6 sm:grid-cols-2">
          {[
            ["Matrícula declarada", sel.matricula],
            ["Jurisdicción", sel.jurisdiccion],
            ["Correo", sel.email],
            ["Recibida", fecha(sel.recibida)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[0.6875rem] uppercase tracking-wider text-ink-400">{k}</dt>
              <dd className="mt-1 text-[0.875rem] text-ink-900">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-7">
          <p className="eyebrow text-brand-600">Documento presentado</p>
          <div className="mt-3 flex items-center justify-between gap-4 border border-ink-900/15 bg-paper px-5 py-4">
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 24 24"
                className="size-7 text-ink-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                aria-hidden
              >
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
                <path d="M14 3v5h5" />
              </svg>
              <span className="text-[0.875rem] text-ink-900">{sel.documento}</span>
            </div>
            <button className="text-[0.8125rem] font-medium text-brand-700 hover:underline">
              Abrir
            </button>
          </div>
        </div>

        <div className="mt-7">
          <p className="eyebrow text-brand-600">Controles de verificación</p>
          <ul className="mt-3 divide-y divide-ink-900/[0.08] border-y border-ink-900/[0.08]">
            {sel.verificacion.map((v) => (
              <li key={v.fuente} className="flex items-start gap-4 py-3.5">
                <span
                  className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
                    v.ok ? "bg-signal-ok-soft text-signal-ok" : "bg-signal-stop-soft text-signal-stop"
                  }`}
                  aria-hidden
                >
                  <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2">
                    {v.ok ? <path d="m2.5 6.2 2.3 2.3L9.5 3.8" /> : <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />}
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.875rem] text-ink-900">{v.fuente}</p>
                  <p className="mt-0.5 text-[0.8125rem] text-ink-600">{v.resultado}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {pendiente ? (
          <div className="mt-8 border-t border-ink-900/10 pt-7">
            <p className="eyebrow mb-3 text-brand-600">Resolución</p>
            <Textarea
              rows={3}
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="Nota interna o motivo del rechazo (se guarda en el legajo del profesional)…"
            />

            {error && (
              <p
                role="alert"
                className="mt-4 border-l-2 border-signal-stop bg-signal-stop-soft px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-800"
              >
                {error}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => resolver("verificado")}
                disabled={pendiendo}
                className="flex h-11 items-center bg-brand-700 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-800 disabled:opacity-45"
              >
                {pendiendo ? "Guardando…" : "Aprobar y habilitar cuenta"}
              </button>
              <button
                onClick={() => resolver("rechazado")}
                disabled={pendiendo}
                className="flex h-11 items-center border border-signal-stop/30 px-5 text-sm font-medium text-signal-stop transition-colors hover:bg-signal-stop-soft disabled:opacity-45"
              >
                Rechazar solicitud
              </button>
              <button className="flex h-11 items-center px-5 text-sm text-ink-600 transition-colors hover:text-ink-900">
                Pedir más documentación
              </button>
            </div>
            <p className="mt-4 text-[0.75rem] leading-relaxed text-ink-500">
              Al aprobar se asigna lista profesional B por defecto y se envía el correo de alta.
              La resolución queda firmada con tu usuario y fecha.
            </p>
          </div>
        ) : (
          <div
            className={`mt-8 border-l-2 px-5 py-4 ${
              actual === "verificado"
                ? "border-signal-ok bg-signal-ok-soft"
                : "border-signal-stop bg-signal-stop-soft"
            }`}
          >
            <p className="text-[0.875rem] leading-relaxed text-ink-800">
              {actual === "verificado" ? (
                <>
                  <span className="font-medium">Solicitud aprobada.</span> La cuenta quedó
                  habilitada con lista profesional B y se notificó por correo a {sel.email}.
                </>
              ) : (
                <>
                  <span className="font-medium">Solicitud rechazada.</span> La documentación no
                  acredita habilitación profesional. Se notificó al solicitante.
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
