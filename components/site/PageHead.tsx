import type { ReactNode } from "react";
import Link from "next/link";

export function PageHead({
  eyebrow,
  titulo,
  bajada,
  migas,
  children,
}: {
  eyebrow: string;
  titulo: ReactNode;
  bajada?: ReactNode;
  migas?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-900/10 bg-white">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div className="shell relative py-14 lg:py-20">
        {migas && (
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-[0.75rem] text-ink-500">
            {migas.map((m, i) => (
              <span key={m.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-ink-300">/</span>}
                <Link href={m.href} className="transition-colors hover:text-brand-700">
                  {m.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow text-brand-600">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-balance text-[2.3rem] leading-[1.1] text-ink-900 sm:text-[3rem]">
          {titulo}
        </h1>
        {bajada && (
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-600">{bajada}</p>
        )}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
