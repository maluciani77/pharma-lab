import type { ReactNode } from "react";

export function SectionHead({
  eyebrow,
  titulo,
  bajada,
  align = "left",
  invert = false,
  children,
}: {
  eyebrow?: string;
  titulo: ReactNode;
  bajada?: ReactNode;
  align?: "left" | "center";
  invert?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${
        children ? "mb-10" : "mb-12"
      }`}
    >
      {eyebrow && (
        <p className={`eyebrow mb-4 ${invert ? "text-brand-300" : "text-brand-600"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-balance text-[2rem] leading-[1.12] sm:text-[2.6rem] ${
          invert ? "text-white" : "text-ink-900"
        }`}
      >
        {titulo}
      </h2>
      {bajada && (
        <p
          className={`mt-5 text-[1.0625rem] leading-relaxed ${
            invert ? "text-ink-300" : "text-ink-600"
          }`}
        >
          {bajada}
        </p>
      )}
      {children && <div className="mt-7">{children}</div>}
    </div>
  );
}
