"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { registrarProfesional, type Resultado } from "@/app/portal/acciones";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Field, Input, Select } from "@/components/ui/Field";

type Perfil = {
  id: string;
  nombre: string;
  docObligatorio: string;
  nota: string;
  campoMatricula: string;
  placeholderMatricula: string;
};

const perfiles: Perfil[] = [
  {
    id: "dermatologo",
    nombre: "Médico/a dermatólogo/a",
    docObligatorio: "Matrícula nacional o provincial vigente",
    nota: "Si tenés certificado de especialista, adjuntalo también: habilita la lista profesional B.",
    campoMatricula: "Matrícula",
    placeholderMatricula: "M.N. 142.886",
  },
  {
    id: "medico",
    nombre: "Médico/a de otra especialidad",
    docObligatorio: "Matrícula nacional o provincial vigente",
    nota: "El acceso se habilita dentro de tu alcance de prescripción.",
    campoMatricula: "Matrícula",
    placeholderMatricula: "M.N. 000.000",
  },
  {
    id: "cosmiatra",
    nombre: "Cosmiatra / cosmetólogo/a",
    docObligatorio: "Título habilitante",
    nota: "Pedimos además la habilitación municipal del establecimiento donde trabajás.",
    campoMatricula: "Matrícula provincial o N.º de título",
    placeholderMatricula: "Mat. prov. 8.412",
  },
  {
    id: "farmacia",
    nombre: "Farmacia o recetario magistral",
    docObligatorio: "Habilitación del establecimiento",
    nota: "Incluí la matrícula de la dirección técnica en el campo correspondiente.",
    campoMatricula: "Matrícula de la DT",
    placeholderMatricula: "M.P. 9.112",
  },
  {
    id: "laboratorio",
    nombre: "Laboratorio cosmético",
    docObligatorio: "Legajo ANMAT de elaboración",
    nota: "Habilita la compra de materias primas, semielaborados y desarrollo de marca propia.",
    campoMatricula: "Legajo ANMAT",
    placeholderMatricula: "Leg. 51.903",
  },
];

const pasos = ["Perfil", "Datos", "Certificado", "Enviado"];

/** Baja solo la inicial, para no arruinar siglas como ANMAT. */
const inicialMinuscula = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);

export function RegistroForm({ demo }: { demo: boolean }) {
  const [estado, accion, enviando] = useActionState<Resultado | null, FormData>(
    registrarProfesional,
    null,
  );
  const [paso, setPaso] = useState(0);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [archivo, setArchivo] = useState<{ nombre: string; peso: string } | null>(null);
  const [arrastrando, setArrastrando] = useState(false);
  const inputFile = useRef<HTMLInputElement>(null);

  const listo = Boolean(estado?.ok);
  const pasoVisible = listo ? 3 : paso;

  const describir = (f: File) => ({
    nombre: f.name,
    peso: f.size > 1024 * 1024 ? `${(f.size / 1024 / 1024).toFixed(2)} MB` : `${Math.round(f.size / 1024)} KB`,
  });

  const tomarArchivo = (f: File | undefined) => {
    if (!f) return;
    setArchivo(describir(f));
  };

  /** Drag & drop: hay que empujar el File al input para que viaje en el FormData. */
  const soltar = (e: React.DragEvent) => {
    e.preventDefault();
    setArrastrando(false);
    const f = e.dataTransfer.files?.[0];
    if (!f || !inputFile.current) return;
    const dt = new DataTransfer();
    dt.items.add(f);
    inputFile.current.files = dt.files;
    setArchivo(describir(f));
  };

  const oculto = (i: number) => pasoVisible !== i;

  return (
    <form action={accion}>
      {/* ── Progreso ── */}
      <ol className="mb-10 flex items-center gap-2">
        {pasos.map((p, i) => (
          <li key={p} className="flex flex-1 items-center gap-2">
            <div className="flex-1">
              <div
                className={`h-0.5 w-full transition-colors duration-500 ${
                  i <= pasoVisible ? "bg-brand-600" : "bg-ink-900/12"
                }`}
              />
              <p
                className={`mt-2.5 text-[0.6875rem] uppercase tracking-wider transition-colors ${
                  i <= pasoVisible ? "text-brand-700" : "text-ink-400"
                }`}
              >
                {i + 1}. {p}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <input type="hidden" name="perfil" value={perfil?.id ?? ""} />

      {/* ── Paso 1: perfil ── */}
      <div hidden={oculto(0)}>
        <h1 className="text-[2rem] leading-tight text-ink-900">¿Qué perfil tenés?</h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
          De esto depende qué documentación te pedimos y qué parte del catálogo se habilita en tu
          cuenta.
        </p>

        <div className="mt-8 space-y-px border-y border-ink-900/10">
          {perfiles.map((p) => (
            <button
              type="button"
              key={p.id}
              onClick={() => setPerfil(p)}
              className={`flex w-full items-start gap-4 border-b border-ink-900/[0.07] px-4 py-4 text-left transition-colors last:border-0 ${
                perfil?.id === p.id ? "bg-brand-50" : "hover:bg-white"
              }`}
            >
              <span
                className={`mt-1 flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  perfil?.id === p.id ? "border-brand-600 bg-brand-600" : "border-ink-900/25"
                }`}
                aria-hidden
              >
                {perfil?.id === p.id && <span className="size-1.5 rounded-full bg-white" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.9375rem] font-medium text-ink-900">{p.nombre}</span>
                <span className="mt-1 block text-[0.8125rem] text-ink-600">
                  Requiere: {inicialMinuscula(p.docObligatorio)}
                </span>
              </span>
            </button>
          ))}
        </div>

        {perfil && (
          <p className="mt-5 border-l-2 border-sand-400 bg-sand-50 px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-700">
            {perfil.nota}
          </p>
        )}

        <div className="mt-8 flex justify-end">
          <Button type="button" size="lg" disabled={!perfil} onClick={() => setPaso(1)}>
            Continuar
          </Button>
        </div>
      </div>

      {/* ── Paso 2: datos ── */}
      <div hidden={oculto(1)}>
        <h1 className="text-[2rem] leading-tight text-ink-900">Tus datos</h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
          Usamos estos datos para verificar la matrícula contra el registro oficial y para emitir
          la facturación.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Field label="Nombre" id="nombre">
            <Input id="nombre" name="nombre" autoComplete="given-name" placeholder="Camila" />
          </Field>
          <Field label="Apellido" id="apellido">
            <Input id="apellido" name="apellido" autoComplete="family-name" placeholder="Benítez" />
          </Field>
          <Field label={perfil?.campoMatricula ?? "Matrícula"} id="mat">
            <Input id="mat" name="matricula" placeholder={perfil?.placeholderMatricula ?? ""} />
          </Field>
          <Field label="Jurisdicción" id="juris">
            <Select id="juris" name="jurisdiccion" defaultValue="">
              <option value="" disabled>
                Elegí una opción
              </option>
              {["CABA", "Buenos Aires", "Córdoba", "Santa Fe", "Mendoza", "Tucumán", "Otra provincia"].map(
                (j) => (
                  <option key={j}>{j}</option>
                ),
              )}
            </Select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Institución, consultorio o razón social" id="inst">
              <Input id="inst" name="institucion" placeholder="Centro Dermatológico Palermo" />
            </Field>
          </div>
          <Field label="CUIT / CUIL" id="cuit">
            <Input id="cuit" name="cuit" placeholder="27-30482915-4" />
          </Field>
          <Field label="Teléfono" id="tel">
            <Input id="tel" name="telefono" autoComplete="tel" placeholder="+54 9 11 …" />
          </Field>
          <div className="sm:col-span-2">
            <Field
              label="Correo electrónico profesional"
              id="mail"
              nota="A esta dirección enviamos la confirmación del alta y los avisos de pedido."
            >
              <Input
                id="mail"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="nombre@consultorio.com"
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Contraseña" id="pass" hint="mínimo 8 caracteres">
              <Input
                id="pass"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                placeholder="••••••••"
              />
            </Field>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <Button type="button" variant="ghost" size="lg" onClick={() => setPaso(0)}>
            ← Volver
          </Button>
          <Button type="button" size="lg" onClick={() => setPaso(2)}>
            Continuar
          </Button>
        </div>
      </div>

      {/* ── Paso 3: certificado ── */}
      <div hidden={oculto(2)}>
        <h1 className="text-[2rem] leading-tight text-ink-900">Acreditación profesional</h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
          Adjuntá tu{" "}
          <span className="text-ink-900">
            {inicialMinuscula(perfil?.docObligatorio ?? "Documentación profesional")}
          </span>
          . La dirección técnica la verifica contra el registro oficial antes de habilitar la
          cuenta.
        </p>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setArrastrando(true);
          }}
          onDragLeave={() => setArrastrando(false)}
          onDrop={soltar}
          className={`mt-8 border-2 border-dashed px-6 py-12 text-center transition-colors ${
            arrastrando ? "border-brand-500 bg-brand-50" : "border-ink-900/18 bg-white"
          }`}
        >
          <input
            ref={inputFile}
            type="file"
            name="certificado"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => tomarArchivo(e.target.files?.[0])}
          />

          {archivo ? (
            <div>
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-signal-ok-soft">
                <svg
                  viewBox="0 0 20 20"
                  className="size-5 text-signal-ok"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden
                >
                  <path d="m4 10.5 4 4 8-8" />
                </svg>
              </div>
              <p className="mt-4 text-[0.9375rem] font-medium text-ink-900">{archivo.nombre}</p>
              <p className="mt-1 font-mono text-[0.75rem] text-ink-500">{archivo.peso}</p>
              <button
                type="button"
                onClick={() => {
                  if (inputFile.current) inputFile.current.value = "";
                  setArchivo(null);
                }}
                className="mt-4 text-[0.8125rem] text-brand-700 hover:underline"
              >
                Elegir otro archivo
              </button>
            </div>
          ) : (
            <div>
              <svg
                viewBox="0 0 24 24"
                className="mx-auto size-9 text-ink-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                aria-hidden
              >
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
                <path d="M14 3v5h5" />
                <path d="M12 17v-6m0 0-2 2m2-2 2 2" />
              </svg>
              <p className="mt-4 text-[0.9375rem] text-ink-800">Arrastrá el certificado acá</p>
              <p className="mt-1.5 text-[0.8125rem] text-ink-500">PDF, JPG o PNG · hasta 10 MB</p>
              <button
                type="button"
                onClick={() => inputFile.current?.click()}
                className="mt-5 border border-ink-900/20 bg-paper px-4 py-2 text-[0.8125rem] text-ink-800 transition-colors hover:border-ink-900/45"
              >
                Elegir archivo
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-3">
          <label className="flex cursor-pointer gap-3 text-[0.8125rem] leading-relaxed text-ink-700">
            <input type="checkbox" name="declara" required className="mt-0.5 size-3.5 shrink-0 accent-brand-600" />
            Declaro que la documentación presentada es auténtica y se encuentra vigente.
          </label>
          <label className="flex cursor-pointer gap-3 text-[0.8125rem] leading-relaxed text-ink-700">
            <input type="checkbox" name="acepta" required className="mt-0.5 size-3.5 shrink-0 accent-brand-600" />
            <span>
              Acepto los{" "}
              <Link href="/profesionales" className="text-brand-700 underline underline-offset-2">
                términos de uso profesional
              </Link>{" "}
              y la política de tratamiento de datos.
            </span>
          </label>
        </div>

        {estado?.mensaje && !estado.ok && (
          <p
            role="alert"
            className="mt-6 border-l-2 border-signal-stop bg-signal-stop-soft px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-800"
          >
            {estado.mensaje}
          </p>
        )}

        {demo && (
          <p className="mt-6 border border-dashed border-brand-500/35 bg-brand-50 px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-700">
            <span className="font-medium text-brand-700">Modo demo.</span> Sin credenciales de
            Supabase la solicitud no se guarda: el formulario cierra el flujo para que puedas
            verlo completo.
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-4">
          <Button type="button" variant="ghost" size="lg" onClick={() => setPaso(1)}>
            ← Volver
          </Button>
          <Button type="submit" size="lg" disabled={!archivo || enviando}>
            {enviando ? "Enviando…" : "Enviar solicitud"}
          </Button>
        </div>
      </div>

      {/* ── Paso 4: enviado ── */}
      <div hidden={oculto(3)}>
        <Badge tone="ok" className="mb-6">
          <span className="size-1.5 rounded-full bg-signal-ok" aria-hidden />
          Solicitud recibida
        </Badge>
        <h1 className="text-[2rem] leading-tight text-ink-900">
          Listo. Tu solicitud está en revisión.
        </h1>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-600">
          Nuestra dirección técnica va a verificar la documentación y te escribe al correo que
          registraste. Normalmente lleva menos de 24 horas hábiles.
        </p>

        <div className="mt-9 border border-ink-900/10 bg-white p-7">
          <p className="eyebrow text-brand-600">Número de solicitud</p>
          <p className="mt-2 font-mono text-[1.375rem] text-ink-900">
            {estado?.solicitud ?? "SOL-0000"}
          </p>
          <dl className="mt-6 divide-y divide-ink-900/10 border-t border-ink-900/10 text-[0.8125rem]">
            {[
              ["Perfil declarado", perfil?.nombre ?? "—"],
              ["Documento adjunto", archivo?.nombre ?? "—"],
              ["Estado", "En revisión por dirección técnica"],
              ["Respuesta estimada", "Menos de 24 h hábiles"],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-5 py-3">
                <dt className="w-36 shrink-0 text-ink-500">{k}</dt>
                <dd className="text-ink-800">{v}</dd>
              </div>
            ))}
          </dl>
          {estado?.mensaje && (
            <p className="mt-5 border-t border-ink-900/10 pt-4 text-[0.75rem] leading-relaxed text-ink-500">
              {estado.mensaje}
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/vademecum"
            className="inline-flex h-11 items-center justify-center border border-ink-900/20 px-5 text-sm text-ink-900 transition-colors hover:border-ink-900/50"
          >
            Mientras tanto, mirá el vademécum
          </Link>
          <Link
            href="/portal"
            className="inline-flex h-11 items-center justify-center bg-brand-700 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-800"
          >
            Ir al portal
          </Link>
        </div>
      </div>
    </form>
  );
}
