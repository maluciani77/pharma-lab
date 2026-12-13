import Link from "next/link";
import { redirect } from "next/navigation";
import { Mark } from "@/components/site/Logo";
import { empresa } from "@/lib/data/empresa";
import { esStaff } from "@/lib/supabase/server";
import { haySupabase } from "@/lib/supabase/config";

const nav = [
  { href: "/lab", label: "Verificaciones" },
  { href: "/lab/pedidos", label: "Producción" },
];

export default async function LabLayout({ children }: LayoutProps<"/lab">) {
  // El panel es solo para la dirección técnica. En modo demo queda abierto.
  if (haySupabase && !(await esStaff())) redirect("/portal");

  return (
    <div className="flex min-h-screen flex-col bg-paper-dim">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950 text-ink-300">
        <div className="flex h-16 items-center justify-between gap-6 px-5 lg:px-10">
          <div className="flex items-center gap-8">
            <Link href="/lab" className="flex items-center gap-2.5">
              <Mark className="size-7 text-brand-300" />
              <span className="font-display text-[1.0625rem] text-white">
                PharmaLab <span className="text-ink-500">/</span>{" "}
                <span className="text-brand-300">Dirección técnica</span>
              </span>
            </Link>
            <nav className="hidden gap-1 sm:flex">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="px-3 py-2 text-[0.8125rem] text-ink-400 transition-colors hover:text-white"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-[0.75rem]">
            <span className="hidden text-ink-500 lg:block">{empresa.direccoria}</span>
            <Link href="/" className="text-ink-400 transition-colors hover:text-white">
              Salir
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 px-5 py-8 lg:px-10 lg:py-10">{children}</main>
    </div>
  );
}
