import type { ReactNode } from "react";
import { materiSections, type MateriId } from "./toc";

export function MateriSection({ id, children }: { id: MateriId; children: ReactNode }) {
  const i = materiSections.findIndex((s) => s.id === id);
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className="scroll-mt-24 border-b py-10 first:pt-0 last:border-b-0">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">Bagian {i + 1}</p>
      <h2 id={`${id}-judul`} className="mt-2 font-display text-3xl font-semibold">{materiSections[i]?.title}</h2>
      <div className="mt-6 max-w-[70ch] space-y-4 leading-relaxed [&_p]:text-foreground/90">{children}</div>
      <a href="#daftar-isi" className="mt-6 inline-block text-sm text-primary hover:underline lg:hidden">↑ Kembali ke daftar isi</a>
    </section>
  );
}
