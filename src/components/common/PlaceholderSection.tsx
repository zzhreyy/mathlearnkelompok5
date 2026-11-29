import type { NavPath } from "@/lib/nav-links";
import { PageNav } from "./PageNav";

export function PlaceholderSection({ items, current }: { items: string[]; current: NavPath }) {
  return (
    <div className="container-page py-12">
      <div className="rounded-lg border border-dashed bg-card p-6 md:p-8">
        <span className="inline-block rounded bg-accent px-2 py-1 font-mono text-xs text-accent-foreground">Segera hadir di tahap berikutnya</span>
        <p className="mt-4 font-medium">Rencana isi halaman ini:</p>
        <ul className="mt-3 space-y-2 text-muted-foreground">
          {items.map((t) => <li key={t} className="flex gap-2"><span className="text-primary">→</span>{t}</li>)}
        </ul>
      </div>
      <PageNav current={current} />
    </div>
  );
}
