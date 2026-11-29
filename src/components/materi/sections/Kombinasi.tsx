import { MateriSection } from "../MateriSection";
import { Callout, M, Steps } from "../Callout";
import { Formula, Frac } from "../Formula";

export function PengertianKombinasi() {
  return (
    <MateriSection id="pengertian-kombinasi">
      <p><strong>Kombinasi</strong> adalah pemilihan <M>r</M> objek dari <M>n</M> objek berbeda <span className="highlight">tanpa memperhatikan urutan</span>. Yang penting hanya siapa atau apa yang terpilih, bukan urutan pengambilannya.</p>
      <Callout kind="contoh" title="Memilih 2 huruf dari A, B, C">
        <div className="flex flex-wrap gap-2 font-mono">
          {["{A, B}", "{A, C}", "{B, C}"].map((s) => <span key={s} className="rounded border bg-card px-3 py-1">{s}</span>)}
        </div>
        <p>Ada <strong>3</strong> pilihan. <M>AB</M> dan <M>BA</M> dianggap sama karena anggotanya sama.</p>
      </Callout>
      <h3 className="pt-2 font-display text-xl font-semibold">Hubungan dengan permutasi</h3>
      <p>Setiap pilihan <M>r</M> objek dapat disusun dalam <M>r!</M> urutan. Karena urutan tidak dihitung, hasil permutasi dibagi <M>r!</M>:</p>
      <p className="overflow-x-auto rounded-lg border bg-card p-4 font-mono">C(n,r) = <Frac num="P(n,r)" den="r!" /> <span className="ml-3 text-muted-foreground">contoh: <Frac num="P(3,2)" den="2!" /> = <Frac num="6" den="2" /> = 3</span></p>
    </MateriSection>
  );
}

export function RumusKombinasi() {
  return (
    <MateriSection id="rumus-kombinasi">
      <Formula label="C(n,r) sama dengan n faktorial dibagi r faktorial kali (n dikurangi r) faktorial" lhs="C(n,r)" num="n!" den="r! (n − r)!" />
      <h3 className="pt-2 font-display text-xl font-semibold">Arti setiap simbol</h3>
      <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
        <dt><M>C(n,r)</M></dt><dd>banyak kombinasi <M>r</M> objek dari <M>n</M> objek (ditulis juga <M>nCr</M> atau koefisien binomial)</dd>
        <dt><M>n</M></dt><dd>banyak seluruh objek yang tersedia</dd>
        <dt><M>r</M></dt><dd>banyak objek yang dipilih, dengan syarat <M>0&nbsp;≤&nbsp;r&nbsp;≤&nbsp;n</M></dd>
        <dt><M>r!</M></dt><dd>pembagi yang menghapus urutan yang sama</dd>
      </dl>
      <h3 className="pt-2 font-display text-xl font-semibold">Cara menggunakan rumus</h3>
      <Steps items={[
        <>Tentukan nilai <M>n</M> dan <M>r</M>.</>,
        <>Pastikan urutan tidak berpengaruh, misalnya membentuk tim, kelompok, atau panitia tanpa jabatan.</>,
        <>Masukkan nilai ke rumus.</>,
        <>Sederhanakan faktorial, lalu hitung.</>,
      ]} />
      <Callout kind="contoh" title="Memilih 3 anggota tim dari 5 orang">
        <p>Semua anggota setara, jadi urutan tidak berpengaruh. <M>n = 5</M>, <M>r = 3</M>.</p>
        <p className="overflow-x-auto py-2 font-mono">C(5,3) = <Frac num="5!" den="3! × 2!" /> = <Frac num="120" den="6 × 2" /> = <Frac num="120" den="12" /> = <strong>10</strong></p>
        <p>Jadi ada <strong>10 cara</strong>.</p>
      </Callout>
      <Callout kind="catatan" title="Sifat penting">
        <ul className="list-disc space-y-1 pl-5">
          <li><M>C(n,r) = C(n, n − r)</M>, contoh <M>C(5,3) = C(5,2) = 10</M>.</li>
          <li><M>C(n,0) = C(n,n) = 1</M>.</li>
        </ul>
      </Callout>
    </MateriSection>
  );
}
