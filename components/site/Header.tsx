"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/Button";

const nav = [
  { href: "/laboratorio", label: "Laboratorio" },
  { href: "/productos", label: "Productos" },
  { href: "/vademecum", label: "Vademécum" },
  { href: "/profesionales", label: "Profesionales" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setAbierto(false), [path]);

  return (
    <>
      <div className="bg-ink-900 text-ink-300">
        <div className="shell flex h-9 items-center justify-between text-[0.6875rem] tracking-wide">
          <p className="truncate">
            Venta exclusiva a profesionales de la salud y laboratorios habilitados
          </p>
          <p className="hidden shrink-0 gap-5 sm:flex">
            <span className="font-mono">+54 11 4963-8800</span>
            <span className="text-ink-500">·</span>
            <span>Lun a vie 8:30–18:30</span>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-ink-900/10 bg-paper/85 backdrop-blur-lg"
            : "border-transparent bg-paper"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => {
              const activo = path === n.href || path.startsWith(n.href + "/");
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`relative px-3.5 py-2 text-[0.875rem] transition-colors ${
                    activo ? "text-brand-700" : "text-ink-700 hover:text-ink-900"
                  }`}
                >
                  {n.label}
                  {activo && (
                    <span className="absolute inset-x-3.5 -bottom-px h-px bg-brand-600" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ButtonLink href="/portal/login" variant="ghost" size="sm">
              Ingresar
            </ButtonLink>
            <ButtonLink href="/portal/registro" size="sm">
              Abrir cuenta profesional
            </ButtonLink>
          </div>

          <button
            onClick={() => setAbierto((v) => !v)}
            className="-mr-2 flex size-10 items-center justify-center lg:hidden"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={abierto}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-ink-900 transition-all duration-300 ${
                  abierto ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-5 bg-ink-900 transition-opacity duration-200 ${
                  abierto ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-ink-900 transition-all duration-300 ${
                  abierto ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>

        {abierto && (
          <div className="border-t border-ink-900/10 bg-paper lg:hidden">
            <nav className="shell flex flex-col py-3">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="border-b border-ink-900/[0.07] py-3.5 text-[0.9375rem] text-ink-800 last:border-0"
                >
                  {n.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-2.5 pb-4">
                <ButtonLink href="/portal/registro">Abrir cuenta profesional</ButtonLink>
                <ButtonLink href="/portal/login" variant="outline">
                  Ingresar al portal
                </ButtonLink>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
