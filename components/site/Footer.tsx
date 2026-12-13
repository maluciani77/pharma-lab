import Link from "next/link";
import { Logo } from "./Logo";
import { empresa } from "@/lib/data/empresa";
import { listarLineas } from "@/lib/repos/catalogo";

const columnas = [
  {
    titulo: "Compañía",
    links: [
      { href: "/laboratorio", label: "El laboratorio" },
      { href: "/laboratorio#calidad", label: "Control de calidad" },
      { href: "/laboratorio#planta", label: "Planta de elaboración" },
      { href: "/contacto", label: "Contacto" },
    ],
  },
  {
    titulo: "Profesionales",
    links: [
      { href: "/profesionales", label: "Cómo trabajar con nosotros" },
      { href: "/portal/registro", label: "Abrir cuenta" },
      { href: "/portal/login", label: "Ingresar al portal" },
      { href: "/vademecum", label: "Vademécum" },
    ],
  },
];

export async function Footer() {
  const lineas = await listarLineas();

  return (
    <footer className="mt-auto bg-ink-950 text-ink-300">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo invert sub={null} />
            <p className="mt-5 max-w-xs text-[0.875rem] leading-relaxed text-ink-400">
              {empresa.descripcion}
            </p>
            <p className="mt-6 font-mono text-[0.6875rem] leading-relaxed text-ink-500">
              {empresa.habilitacion}
              <br />
              {empresa.direccoria}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5 text-brand-300">Líneas</p>
            <ul className="space-y-3">
              {lineas.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/productos?linea=${l.slug}`}
                    className="text-[0.875rem] text-ink-400 transition-colors hover:text-white"
                  >
                    {l.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {columnas.map((c) => (
            <div key={c.titulo}>
              <p className="eyebrow mb-5 text-brand-300">{c.titulo}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="text-[0.875rem] text-ink-400 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 text-[0.75rem] text-ink-500 sm:grid-cols-2">
          <div className="space-y-1.5">
            <p>{empresa.direccion}</p>
            <p>{empresa.planta}</p>
            <p className="font-mono">
              {empresa.telefono} · {empresa.emailGeneral} · CUIT {empresa.cuit}
            </p>
          </div>
          <div className="space-y-1.5 sm:text-right">
            <p>© {empresa.nombre} S.A. Todos los derechos reservados.</p>
            <p className="max-w-sm sm:ml-auto">
              La información técnica de este sitio está destinada exclusivamente a profesionales
              de la salud. No constituye consejo médico ni reemplaza la consulta profesional.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
