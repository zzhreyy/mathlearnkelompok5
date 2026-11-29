import type { ReactNode } from "react";

const styles = {
  contoh: "border-primary/40 bg-secondary",
  catatan: "border-border bg-card",
  ingat: "border-accent bg-accent/30",
};
const labels = { contoh: "Contoh", catatan: "Catatan", ingat: "Ingat" };

export function Callout({ kind, title, children }: { kind: keyof typeof styles; title?: string; children: ReactNode }) {
  return (
    <aside className={`rounded-lg border-l-4 border p-5 ${styles[kind]}`}>
      <p className="font-semibold"><span className="highlight">{labels[kind]}</span>{title && <span className="font-normal text-muted-foreground"> · {title}</span>}</p>
      <div className="mt-2 space-y-2">{children}</div>
    </aside>
  );
}

export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="space-y-2">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs text-primary-foreground">{i + 1}</span>
          <span className="min-w-0">{t}</span>
        </li>
      ))}
    </ol>
  );
}

export function M({ children }: { children: ReactNode }) {
  return <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.92em]">{children}</code>;
}
