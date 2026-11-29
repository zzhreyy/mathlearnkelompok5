import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const items = [
  { name: "Permutasi", rule: "Urutan diperhatikan", formula: "P(n,r) = n! / (n−r)!", example: "Memilih ketua & wakil dari 3 orang (A, B, C):", result: "P(3,2) = 6 cara", note: "AB ≠ BA" },
  { name: "Kombinasi", rule: "Urutan tidak diperhatikan", formula: "C(n,r) = n! / (r!(n−r)!)", example: "Memilih 2 perwakilan dari 3 orang (A, B, C):", result: "C(3,2) = 3 cara", note: "AB = BA" },
];

export function HomeSummary() {
  return (
    <section className="border-y bg-secondary">
      <div className="container-page py-16 md:py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Ringkasan Materi</p>
        <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Permutasi vs Kombinasi</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {items.map((it) => (
            <div key={it.name} className="rounded-lg border bg-card p-6 shadow-soft md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-2xl font-semibold">{it.name}</p>
                <span className="rounded bg-accent px-2 py-1 font-mono text-xs text-accent-foreground">{it.rule}</span>
              </div>
              <p className="mt-5 rounded-md bg-secondary px-4 py-3 font-mono text-lg">{it.formula}</p>
              <p className="mt-5 text-sm text-muted-foreground">{it.example}</p>
              <p className="mt-1 font-mono">{it.result} <span className="text-muted-foreground">· {it.note}</span></p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-dashed bg-card p-5">
          <p><span className="font-semibold">Kunci perbedaan:</span> <span className="text-muted-foreground">jika urutan mengubah hasil, gunakan permutasi; jika tidak, gunakan kombinasi.</span></p>
          <Link to="/materi" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:underline">Pelajari selengkapnya <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
