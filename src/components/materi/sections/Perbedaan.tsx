import { MateriSection } from "../MateriSection";
import { Callout, M } from "../Callout";

const rows: [string, string, string][] = [
  ["Urutan", "Diperhatikan (AB ≠ BA)", "Tidak diperhatikan (AB = BA)"],
  ["Kegiatan", "Menyusun", "Memilih"],
  ["Kata kunci", "jabatan, peringkat, posisi, susunan, kode", "tim, kelompok, panitia, himpunan, sampel"],
  ["Rumus", "P(n,r) = n! / (n − r)!", "C(n,r) = n! / (r!(n − r)!)"],
  ["Hasil n = 5, r = 3", "60", "10"],
  ["Besar hasil", "Lebih besar atau sama", "Lebih kecil atau sama"],
];

export function Perbedaan() {
  return (
    <MateriSection id="perbedaan">
      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <caption className="sr-only">Tabel perbandingan Permutasi dan Kombinasi</caption>
          <thead className="bg-secondary">
            <tr><th scope="col" className="p-3">Aspek</th><th scope="col" className="p-3">Permutasi</th><th scope="col" className="p-3">Kombinasi</th></tr>
          </thead>
          <tbody>
            {rows.map(([a, p, c]) => (
              <tr key={a} className="border-t">
                <th scope="row" className="p-3 font-medium">{a}</th>
                <td className={`p-3 ${a === "Rumus" || a.startsWith("Hasil") ? "font-mono" : ""}`}>{p}</td>
                <td className={`p-3 ${a === "Rumus" || a.startsWith("Hasil") ? "font-mono" : ""}`}>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout kind="contoh" title="Permutasi">
          <p>Juara 1 dan juara 2 dari 4 peserta. Juara 1 berbeda dengan juara 2, jadi <M>P(4,2) = 4 × 3 = 12</M> cara.</p>
        </Callout>
        <Callout kind="contoh" title="Kombinasi">
          <p>2 perwakilan dari 4 peserta. Keduanya setara, jadi <M>C(4,2) = 12 / 2! = 6</M> cara.</p>
        </Callout>
      </div>
      <h3 className="pt-2 font-display text-xl font-semibold">Kapan memakai yang mana?</h3>
      <div className="rounded-lg border-2 border-dashed border-primary/40 bg-card p-5">
        <p className="font-medium">Tanyakan: <em>“Jika urutan objek ditukar, apakah hasilnya menjadi berbeda?”</em></p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <p className="rounded-md bg-primary p-4 text-primary-foreground"><strong>Ya, berbeda</strong> → gunakan <strong>Permutasi</strong></p>
          <p className="rounded-md bg-accent p-4 text-accent-foreground"><strong>Tidak, sama saja</strong> → gunakan <strong>Kombinasi</strong></p>
        </div>
      </div>
    </MateriSection>
  );
}
