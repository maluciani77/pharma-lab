import { Mark } from "./Logo";

/** Rótulo de lote: la pieza gráfica del hero, en lugar de una foto de stock. */
export function Rotulo() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 grid-dots opacity-50" aria-hidden />
      <div className="absolute -right-3 -top-3 hidden size-24 rounded-full border border-sand-300/60 lg:block" aria-hidden />

      <div className="relative bg-white p-7 shadow-[0_1px_2px_rgba(10,27,36,.06),0_24px_60px_-30px_rgba(10,27,36,.28)] sm:p-9">
        <div className="flex items-start justify-between gap-6 border-b border-ink-900/10 pb-5">
          <div className="flex items-center gap-2.5">
            <Mark className="size-7 text-brand-600" />
            <div>
              <p className="font-display text-[1.0625rem] leading-none text-ink-900">PharmaLab</p>
              <p className="mt-1 text-[0.5625rem] uppercase tracking-[0.16em] text-ink-500">
                Preparado magistral
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-[0.625rem] text-ink-400">LOTE</p>
            <p className="font-mono text-[0.8125rem] text-ink-900">L26-1187</p>
          </div>
        </div>

        <div className="py-6">
          <p className="eyebrow text-brand-600">Fórmula</p>
          <h3 className="mt-2.5 text-[1.5rem] leading-tight text-ink-900">
            Crema despigmentante triple
          </h3>
          <dl className="mt-6 divide-y divide-ink-900/[0.08] border-y border-ink-900/[0.08]">
            {[
              ["Hidroquinona", "4,00 %"],
              ["Tretinoína", "0,05 %"],
              ["Fluocinolona acetónido", "0,01 %"],
              ["Base crema c.s.p.", "30 g"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-[0.8125rem] text-ink-700">{k}</dt>
                <dd className="font-mono text-[0.8125rem] text-ink-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink-900/10 pt-5 text-[0.6875rem]">
          <div>
            <p className="text-ink-400">Elaborado</p>
            <p className="mt-0.5 font-mono text-ink-800">10.12.2026</p>
          </div>
          <div>
            <p className="text-ink-400">Vencimiento</p>
            <p className="mt-0.5 font-mono text-ink-800">10.03.2027</p>
          </div>
          <div>
            <p className="text-ink-400">Conservación</p>
            <p className="mt-0.5 text-ink-800">15–25 °C, al abrigo de la luz</p>
          </div>
          <div>
            <p className="text-ink-400">Control analítico</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-ink-800">
              <span className="size-1.5 rounded-full bg-signal-ok" aria-hidden />
              Lote liberado
            </p>
          </div>
        </div>

        <p className="mt-5 border-t border-ink-900/10 pt-4 font-display text-[0.8125rem] italic text-ink-500">
          Dra. Valentina Iriarte — Directora Técnica, M.N. 14.882
        </p>
      </div>
    </div>
  );
}
