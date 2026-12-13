"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { enviarPedido } from "@/app/portal/(app)/acciones";
import { precio, type Producto } from "@/lib/data/productos";

type Item = {
  sku: string;
  nombre: string;
  presentacion: string;
  unitario: number;
  cantidad: number;
};

type Ctx = {
  items: Item[];
  agregar: (p: Producto) => void;
  cambiar: (sku: string, delta: number) => void;
  quitar: (sku: string) => void;
  vaciar: () => void;
  unidades: number;
  subtotal: number;
  descuento: number;
  /** Precio de catálogo con el descuento de la lista asignada. */
  precioPro: (base: number) => number;
};

const CarritoCtx = createContext<Ctx | null>(null);

export const usarCarrito = () => {
  const c = useContext(CarritoCtx);
  if (!c) throw new Error("usarCarrito debe usarse dentro de <CarritoProvider>");
  return c;
};

export function CarritoProvider({
  descuento,
  children,
}: {
  descuento: number;
  children: ReactNode;
}) {
  const [items, setItems] = useState<Item[]>([]);

  const precioPro = useCallback(
    (base: number) => Math.round((base * (100 - descuento)) / 100),
    [descuento],
  );

  const agregar = useCallback(
    (p: Producto) => {
      setItems((prev) => {
        const existe = prev.find((i) => i.sku === p.sku);
        if (existe) {
          return prev.map((i) =>
            i.sku === p.sku ? { ...i, cantidad: i.cantidad + p.minimo } : i,
          );
        }
        return [
          ...prev,
          {
            sku: p.sku,
            nombre: p.nombre,
            presentacion: p.presentacion,
            unitario: precioPro(p.precio),
            cantidad: p.minimo,
          },
        ];
      });
    },
    [precioPro],
  );

  const cambiar = useCallback((sku: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.sku === sku ? { ...i, cantidad: Math.max(0, i.cantidad + delta) } : i))
        .filter((i) => i.cantidad > 0),
    );
  }, []);

  const quitar = useCallback(
    (sku: string) => setItems((prev) => prev.filter((i) => i.sku !== sku)),
    [],
  );

  const vaciar = useCallback(() => setItems([]), []);

  const valor = useMemo<Ctx>(
    () => ({
      items,
      agregar,
      cambiar,
      quitar,
      vaciar,
      unidades: items.reduce((a, i) => a + i.cantidad, 0),
      subtotal: items.reduce((a, i) => a + i.unitario * i.cantidad, 0),
      descuento,
      precioPro,
    }),
    [items, agregar, cambiar, quitar, vaciar, descuento, precioPro],
  );

  return <CarritoCtx.Provider value={valor}>{children}</CarritoCtx.Provider>;
}

export function PanelCarrito() {
  const { items, cambiar, quitar, vaciar, unidades, subtotal } = usarCarrito();
  const [entrega, setEntrega] = useState("Retiro en Av. Córdoba 2347");
  const [paciente, setPaciente] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [hecho, setHecho] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function confirmar() {
    setEnviando(true);
    setError(null);
    const r = await enviarPedido({
      items: items.map((i) => ({
        sku: i.sku,
        nombre: i.nombre,
        detalle: i.presentacion,
        cantidad: i.cantidad,
        unitario: i.unitario,
      })),
      entrega,
      paciente: paciente.trim() || undefined,
    });
    setEnviando(false);
    if (r.ok) setHecho(r.id ?? "—");
    else setError(r.error ?? "No pudimos registrar el pedido.");
  }

  if (hecho) {
    return (
      <div className="border border-signal-ok/25 bg-signal-ok-soft p-7">
        <p className="eyebrow text-signal-ok">Pedido enviado</p>
        <p className="mt-3 font-mono text-[1.25rem] text-ink-900">{hecho}</p>
        <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-700">
          Lo recibimos. Vas a poder seguir su estado desde Pedidos, y te avisamos por correo
          cuando entre en control de calidad.
        </p>
        <button
          onClick={() => {
            setHecho(null);
            vaciar();
          }}
          className="mt-5 text-[0.8125rem] font-medium text-brand-700 hover:underline"
        >
          Armar otro pedido
        </button>
      </div>
    );
  }

  return (
    <div className="border border-ink-900/10 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-ink-900/10 px-6 py-4">
        <p className="eyebrow text-brand-600">Pedido en curso</p>
        <span className="font-mono text-[0.75rem] text-ink-500">
          {unidades} {unidades === 1 ? "unidad" : "unidades"}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="px-6 py-10 text-center text-[0.8125rem] leading-relaxed text-ink-500">
          Todavía no agregaste productos. Buscá en el catálogo y sumalos acá.
        </p>
      ) : (
        <>
          <ul className="divide-y divide-ink-900/[0.08] px-6">
            {items.map((i) => (
              <li key={i.sku} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[0.875rem] leading-snug text-ink-900">{i.nombre}</p>
                    <p className="mt-0.5 font-mono text-[0.6875rem] text-ink-400">
                      {i.sku} · {i.presentacion}
                    </p>
                  </div>
                  <button
                    onClick={() => quitar(i.sku)}
                    aria-label={`Quitar ${i.nombre}`}
                    className="shrink-0 text-ink-400 transition-colors hover:text-signal-stop"
                  >
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 4l8 8M12 4l-8 8" />
                    </svg>
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="flex items-center border border-ink-900/15">
                    <button
                      onClick={() => cambiar(i.sku, -1)}
                      className="flex size-7 items-center justify-center text-ink-600 transition-colors hover:bg-ink-900/5"
                      aria-label="Restar una unidad"
                    >
                      −
                    </button>
                    <span className="w-9 text-center font-mono text-[0.8125rem] text-ink-900">
                      {i.cantidad}
                    </span>
                    <button
                      onClick={() => cambiar(i.sku, 1)}
                      className="flex size-7 items-center justify-center text-ink-600 transition-colors hover:bg-ink-900/5"
                      aria-label="Sumar una unidad"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-mono text-[0.8125rem] text-ink-900">
                    {precio(i.unitario * i.cantidad)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-4 border-t border-ink-900/10 px-6 py-5">
            <label className="block">
              <span className="mb-1.5 block text-[0.75rem] font-medium text-ink-700">Entrega</span>
              <select
                value={entrega}
                onChange={(e) => setEntrega(e.target.value)}
                className="w-full border border-ink-900/15 bg-white px-3 py-2 text-[0.8125rem] text-ink-900 rounded-xs focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
              >
                <option>Retiro en Av. Córdoba 2347</option>
                <option>Retiro en planta Pilar</option>
                <option>Envío a consultorio (CABA y GBA)</option>
                <option>Envío al interior por transporte</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[0.75rem] font-medium text-ink-700">
                Paciente <span className="font-normal text-ink-400">· iniciales, opcional</span>
              </span>
              <input
                value={paciente}
                onChange={(e) => setPaciente(e.target.value)}
                placeholder="M. A. S."
                className="w-full border border-ink-900/15 bg-white px-3 py-2 text-[0.8125rem] text-ink-900 rounded-xs placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
              />
            </label>

            <dl className="space-y-2 border-t border-ink-900/10 pt-4 text-[0.8125rem]">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">Subtotal · lista profesional</dt>
                <dd className="font-mono text-ink-900">{precio(subtotal)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-500">IVA 21 %</dt>
                <dd className="font-mono text-ink-700">{precio(Math.round(subtotal * 0.21))}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-ink-900/10 pt-2.5">
                <dt className="font-medium text-ink-900">Total</dt>
                <dd className="font-mono text-[0.9375rem] font-medium text-ink-900">
                  {precio(Math.round(subtotal * 1.21))}
                </dd>
              </div>
            </dl>

            {error && (
              <p
                role="alert"
                className="border-l-2 border-signal-stop bg-signal-stop-soft px-3 py-2.5 text-[0.75rem] leading-relaxed text-ink-800"
              >
                {error}
              </p>
            )}

            <button
              onClick={confirmar}
              disabled={enviando}
              className="flex h-11 w-full items-center justify-center bg-brand-700 text-sm font-medium text-white transition-colors hover:bg-brand-800 disabled:opacity-45"
            >
              {enviando ? "Enviando…" : "Enviar pedido al laboratorio"}
            </button>
            <p className="text-[0.6875rem] leading-relaxed text-ink-500">
              Los preparados bajo receta requieren adjuntar la prescripción. Te la vamos a pedir
              antes de la elaboración.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export function BotonAgregar({ producto }: { producto: Producto }) {
  const { agregar, items } = usarCarrito();
  const enPedido = items.find((i) => i.sku === producto.sku);

  return (
    <button
      onClick={() => agregar(producto)}
      className={`flex h-9 items-center justify-center gap-1.5 border px-3.5 text-[0.8125rem] font-medium transition-colors ${
        enPedido
          ? "border-brand-600 bg-brand-50 text-brand-700"
          : "border-ink-900/20 text-ink-900 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700"
      }`}
    >
      {enPedido ? `En el pedido · ${enPedido.cantidad}` : "Agregar"}
    </button>
  );
}
