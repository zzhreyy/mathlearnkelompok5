import { MateriSection } from "../MateriSection";
import { Callout } from "../Callout";

export function Pengantar() {
  return (
    <MateriSection id="pengantar">
      <p>Permutasi dan Kombinasi termasuk bagian dari <strong>kaidah pencacahan</strong> dalam Matematika Diskrit, yaitu cara menghitung banyaknya kemungkinan tanpa harus mendaftar satu per satu.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border bg-card p-5">
          <p className="font-display text-xl font-semibold">Permutasi</p>
          <p className="mt-1 text-muted-foreground">Menghitung banyak cara <strong className="text-foreground">menyusun</strong> objek. Urutan diperhatikan.</p>
        </div>
        <div className="rounded-lg border bg-card p-5">
          <p className="font-display text-xl font-semibold">Kombinasi</p>
          <p className="mt-1 text-muted-foreground">Menghitung banyak cara <strong className="text-foreground">memilih</strong> objek. Urutan tidak diperhatikan.</p>
        </div>
      </div>
      <h3 className="pt-2 font-display text-xl font-semibold">Tujuan mempelajari</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li>Menghitung banyak susunan atau pilihan dengan cepat dan tepat, meskipun jumlahnya sangat besar.</li>
        <li>Menjadi dasar untuk mempelajari teori peluang dan statistika.</li>
        <li>Membantu menyelesaikan masalah nyata, seperti menyusun kata sandi, jadwal, nomor antrean, atau membentuk tim.</li>
        <li>Melatih cara berpikir sistematis yang banyak dipakai di ilmu komputer.</li>
      </ul>
      <Callout kind="ingat">
        <p>Pertanyaan kunci sepanjang materi ini: <em>apakah urutan berpengaruh pada hasil?</em></p>
      </Callout>
    </MateriSection>
  );
}
