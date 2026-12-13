import type { ReactNode } from "react";

const tones = {
  ok: "bg-signal-ok-soft text-signal-ok border-signal-ok/20",
  wait: "bg-signal-wait-soft text-signal-wait border-signal-wait/20",
  stop: "bg-signal-stop-soft text-signal-stop border-signal-stop/20",
  neutral: "bg-ink-900/[0.045] text-ink-600 border-ink-900/10",
  brand: "bg-brand-50 text-brand-700 border-brand-500/20",
  sand: "bg-sand-50 text-sand-700 border-sand-500/25",
} as const;

export function Badge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[0.6875rem] font-medium tracking-wide rounded-xs ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Dot({ tone = "ok" }: { tone?: "ok" | "wait" | "stop" }) {
  const c = { ok: "bg-signal-ok", wait: "bg-signal-wait", stop: "bg-signal-stop" }[tone];
  return <span className={`size-1.5 rounded-full ${c}`} aria-hidden />;
}
