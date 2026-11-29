import { MateriSection } from "../MateriSection";
import { Callout, M, Steps } from "../Callout";
import { Formula, Frac } from "../Formula";

export function PengertianPermutasi() {
  return (
    <MateriSection id="pengertian-permutasi">
      <p><strong>Permutasi</strong> adalah susunan <M>r</M> objek yang diambil dari <M>n</M> objek berbeda, dengan <span className="highlight">urutan diperhatikan</span>. Dua susunan dengan anggota sama tetapi urutan berbeda dihitung sebagai dua susunan yang berbeda.</p>
      <Callout kind="contoh" title="Menyusun 2 huruf dari A, B, C">
        <div className="flex flex-wrap gap-2 font-mono">
          {["AB", "BA", "AC", "CA", "BC", "CB"].map((s) => <span key={s} className="rounded border bg-card px-3 py-1">{s}</span>)}
        </div>
        <p>Ada <strong>6</strong> susunan. <M>AB</M> dan <M>BA</M> dihitung berbeda karena urutannya berbeda.</p>
      </Callout>
      <h3 className="pt-2 font-display text-xl font-semibold">Mengenal faktorial</h3>
      <p>Rumus permutasi memakai <strong>faktorial</strong>, ditulis <M>n!</M>, yaitu hasil kali bilangan bulat dari <M>n</M> turun sampai 1.</p>
      <div className="overflow-x-auto rounded-lg border bg-card p-5 font-mono text-sm md:text-base">
        <p>n! = n × (n − 1) × (n − 2) × … × 1</p>
        <p className="mt-2">5! = 5 × 4 × 3 × 2 × 1 = 120</p>
        <p className="mt-2">0! = 1 <span className="text-muted-foreground">(kesepakatan)</span></p>
      </div>
    </MateriSection>
  );
}

export function RumusPermutasi() {
  return (
    <MateriSection id="rumus-permutasi">
      <Formula label="P(n,r) sama dengan n faktorial dibagi (n dikurangi r) faktorial" lhs="P(n,r)" num="n!" den="(n − r)!" />
      <h3 className="pt-2 font-display text-xl font-semibold">Arti setiap simbol</h3>
      <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">
        <dt><M>P(n,r)</M></dt><dd>banyak permutasi <M>r</M> objek dari <M>n</M> objek (ditulis juga <M>nPr</M>)</dd>
        <dt><M>n</M></dt><dd>banyak seluruh objek yang tersedia</dd>
        <dt><M>r</M></dt><dd>banyak objek yang disusun, dengan syarat <M>0&nbsp;≤&nbsp;r&nbsp;≤&nbsp;n</M></dd>
        <dt><M>!</M></dt><dd>faktorial</dd>
      </dl>
      <h3 className="pt-2 font-display text-xl font-semibold">Cara menggunakan rumus</h3>
      <Steps items={[
        <>Tentukan nilai <M>n</M> (objek tersedia) dan <M>r</M> (objek yang disusun).</>,
        <>Pastikan urutan berpengaruh, misalnya ada jabatan, peringkat, atau posisi.</>,
        <>Masukkan nilai ke rumus.</>,
        <>Sederhanakan faktorial dengan mencoret bagian yang sama, lalu hitung.</>,
      ]} />
      <Callout kind="contoh" title="Memilih ketua, sekretaris, dan bendahara dari 5 orang">
        <p>Jabatan berbeda, jadi urutan berpengaruh. <M>n = 5</M>, <M>r = 3</M>.</p>
        <p className="overflow-x-auto py-2 font-mono">P(5,3) = <Frac num="5!" den="(5 − 3)!" /> = <Frac num="5!" den="2!" /> = <Frac num="5 × 4 × 3 × 2!" den="2!" /> = 5 × 4 × 3 = <strong>60</strong></p>
        <p>Jadi ada <strong>60 cara</strong>.</p>
      </Callout>
      <Callout kind="catatan">
        <p>Jika semua objek disusun (<M>r = n</M>), maka <M>P(n,n) = n!</M>, karena <M>0! = 1</M>.</p>
      </Callout>
    </MateriSection>
  );
}
