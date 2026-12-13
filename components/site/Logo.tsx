import Link from "next/link";

/** Marca: hexágono (anillo bencénico estilizado) con gota central. */
export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none">
      <path
        d="M20 2.6 34.9 11.3v17.4L20 37.4 5.1 28.7V11.3L20 2.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity=".9"
      />
      <path
        d="M20 9.4 29 14.7v10.6L20 30.6 11 25.3V14.7L20 9.4Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".35"
      />
      <path
        d="M20 14c2.6 3.3 4 5.6 4 7.5a4 4 0 0 1-8 0c0-1.9 1.4-4.2 4-7.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Logo({
  invert = false,
  sub = "Farmacia magistral & laboratorio",
  href = "/",
}: {
  invert?: boolean;
  sub?: string | null;
  href?: string;
}) {
  return (
    <Link href={href} className="group flex items-center gap-3">
      <Mark className={`size-9 shrink-0 ${invert ? "text-brand-300" : "text-brand-600"}`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.3rem] tracking-tight ${
            invert ? "text-white" : "text-ink-900"
          }`}
        >
          Pharma<span className={invert ? "text-brand-300" : "text-brand-600"}>Lab</span>
        </span>
        {sub && (
          <span
            className={`mt-1 text-[0.5625rem] font-medium uppercase tracking-[0.18em] ${
              invert ? "text-ink-400" : "text-ink-500"
            }`}
          >
            {sub}
          </span>
        )}
      </span>
    </Link>
  );
}
