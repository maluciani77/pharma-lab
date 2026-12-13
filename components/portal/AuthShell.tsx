import Link from "next/link";
import type { ReactNode } from "react";
import { Logo, Mark } from "@/components/site/Logo";

export function AuthShell({
  children,
  aside,
}: {
  children: ReactNode;
  aside: { eyebrow: string; titulo: string; texto: string; puntos: string[] };
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_0.85fr]">
      <div className="flex flex-col px-5 py-8 sm:px-10 lg:px-16 lg:py-12">
        <div className="flex items-center justify-between gap-6">
          <Logo sub={null} />
          <Link
            href="/"
            className="text-[0.8125rem] text-ink-500 transition-colors hover:text-ink-900"
          >
            ← Volver al sitio
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-12">
          {children}
        </div>
      </div>

      <aside className="relative hidden overflow-hidden bg-ink-950 px-16 py-12 text-ink-300 lg:flex lg:flex-col lg:justify-center">
        <div className="absolute inset-0 grid-dots opacity-[0.13]" aria-hidden />
        <div
          className="absolute -left-24 top-1/3 size-[26rem] rounded-full bg-brand-700/20 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-md">
          <Mark className="size-10 text-brand-300" />
          <p className="eyebrow mt-10 text-brand-300">{aside.eyebrow}</p>
          <h2 className="mt-4 text-balance text-[2rem] leading-tight text-white">
            {aside.titulo}
          </h2>
          <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-400">{aside.texto}</p>
          <ul className="mt-9 space-y-4 border-t border-white/10 pt-8">
            {aside.puntos.map((p) => (
              <li key={p} className="flex gap-3.5 text-[0.875rem] leading-relaxed text-ink-300">
                <svg
                  viewBox="0 0 16 16"
                  className="mt-0.5 size-4 shrink-0 text-brand-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden
                >
                  <path d="m3 8.5 3.2 3.2L13 5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
