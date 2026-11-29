import type { ReactNode } from "react";

export function Frac({ num, den }: { num: ReactNode; den: ReactNode }) {
  return (
    <span className="mx-1 inline-flex flex-col items-center whitespace-nowrap align-middle">
      <span className="px-1 pb-1">{num}</span>
      <span className="w-full border-t-2 border-foreground px-1 pt-1">{den}</span>
    </span>
  );
}

export function Formula({ lhs, num, den, label }: { lhs: ReactNode; num: ReactNode; den: ReactNode; label: string }) {
  return (
    <figure role="math" aria-label={label} className="overflow-x-auto rounded-lg border-2 border-primary/30 bg-card bg-grid px-6 py-8 text-center shadow-soft">
      <span className="inline-flex items-center gap-3 whitespace-nowrap font-mono text-xl sm:text-2xl md:text-3xl">
        <span>{lhs}</span><span>=</span><Frac num={num} den={den} />
      </span>
    </figure>
  );
}
