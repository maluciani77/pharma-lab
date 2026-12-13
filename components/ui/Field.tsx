import type { ComponentPropsWithoutRef, ReactNode } from "react";

const control =
  "w-full bg-white border border-ink-900/15 px-3.5 py-2.5 text-sm text-ink-900 rounded-xs placeholder:text-ink-400 transition-colors hover:border-ink-900/25 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15";

export function Label({
  children,
  hint,
  htmlFor,
}: {
  children: ReactNode;
  hint?: string;
  htmlFor?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-3">
      <span className="text-[0.8125rem] font-medium text-ink-800">{children}</span>
      {hint && <span className="text-[0.6875rem] text-ink-400">{hint}</span>}
    </label>
  );
}

export function Input({ className = "", ...rest }: ComponentPropsWithoutRef<"input">) {
  return <input className={`${control} ${className}`} {...rest} />;
}

export function Select({ className = "", ...rest }: ComponentPropsWithoutRef<"select">) {
  return <select className={`${control} appearance-none pr-9 ${className}`} {...rest} />;
}

export function Textarea({ className = "", ...rest }: ComponentPropsWithoutRef<"textarea">) {
  return <textarea className={`${control} resize-y ${className}`} {...rest} />;
}

export function Field({
  label,
  hint,
  nota,
  id,
  children,
}: {
  label: string;
  hint?: string;
  nota?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id} hint={hint}>
        {label}
      </Label>
      {children}
      {nota && <p className="mt-1.5 text-[0.75rem] text-ink-500">{nota}</p>}
    </div>
  );
}
