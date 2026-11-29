# Rencana Tahap 2 — Halaman Beranda

Hanya `src/routes/index.tsx` (dan komponen khusus Beranda) yang diubah. Header, footer, navigasi, dan enam halaman placeholder tidak disentuh. Tanpa database, login, kalkulator, kuis, atau materi yang berfungsi.

## Susunan halaman

```text
[Header — tetap]
1. Hero            judul + deskripsi + tombol + ilustrasi
2. Pengenalan      apa itu MathLearn + 3 nilai utama
3. Ringkasan       kartu Permutasi | kartu Kombinasi + perbedaan singkat
4. Fitur           4 kartu: Contoh Soal, Kalkulator, Kuis, Video
5. Ajakan (CTA)    pita biru tinta + tombol Mulai Belajar
[Footer — tetap]
```

## 1. Hero
- Label kecil "Matematika Diskrit", judul besar "MathLearn" dengan slogan bersorot kuning ("Hitung cara, pahami polanya."), deskripsi singkat website.
- Tombol utama "Mulai Belajar" -> /materi; tombol kedua "Lihat Contoh Soal" -> /contoh-soal.
- Ilustrasi di kanan: kartu-kartu angka 1–2–3 yang disusun ulang (urutan berbeda = permutasi) dan lingkaran pilihan (kombinasi), dibuat dengan kotak/teks berwarna tema (tanpa gambar luar), sedikit miring seperti kertas catatan. Di HP ilustrasi pindah ke bawah teks.

## 2. Pengenalan MathLearn
- Judul "Apa itu MathLearn?" + paragraf: media belajar Permutasi dan Kombinasi untuk mahasiswa, menggabungkan teori, contoh, latihan, dan video.
- 3 poin berikon (lucide): Materi terstruktur (BookOpen), Belajar interaktif (MousePointerClick), Bisa di HP & laptop (Smartphone).

## 3. Ringkasan Materi
- Dua kartu berdampingan:
  - Permutasi: "urutan diperhatikan", rumus `P(n,r) = n! / (n−r)!`, contoh mini: menyusun ketua & wakil dari 3 orang = 6 cara (AB ≠ BA).
  - Kombinasi: "urutan tidak diperhatikan", rumus `C(n,r) = n! / (r!(n−r)!)`, contoh mini: memilih 2 dari 3 orang = 3 cara (AB = BA).
- Baris kecil "Kunci perbedaan" + tautan "Pelajari selengkapnya" -> /materi.
- Teks statis saja, tanpa perhitungan.

## 4. Fitur Pembelajaran
- Grid 4 kartu berikon: Contoh Soal (ListChecks) -> /contoh-soal, Kalkulator (Calculator) -> /kalkulator, Kuis (Trophy) -> /kuis, Video (PlayCircle) -> /video.
- Label dan deskripsi diambil dari `nav-links.ts` agar tetap satu sumber; ikon dipetakan per alamat halaman.
- Efek ringan saat kursor di atas kartu (naik sedikit + bayangan).
- Grid enam kartu "Jelajahi MathLearn" yang lama digantikan bagian ini.

## 5. Ajakan Belajar (CTA)
- Panel lebar latar biru tinta dengan pola kisi halus, judul "Siap memahami Permutasi dan Kombinasi?", kalimat singkat, tombol kuning "Mulai Belajar" -> /materi dan tombol garis "Coba Kuis" -> /kuis.

## Desain & responsif
- Tetap warna krem/biru tinta/kuning stabilo dan font Fraunces/Plus Jakarta Sans/JetBrains Mono; semua warna dari token yang ada.
- Kolom: Hero & Ringkasan 1 kolom di HP, 2 kolom di laptop; Fitur 1 → 2 → 4 kolom; Pengenalan 1 → 3 kolom.
- Tombol tinggi min 44px; tanpa gulir horizontal di 375px.

## Checklist pengujian
- [ ] Kelima bagian tampil berurutan di laptop (1280px) dan HP (375px), tanpa gulir samping.
- [ ] Setiap tombol/kartu membuka halaman yang benar (/materi, /contoh-soal, /kalkulator, /kuis, /video).
- [ ] Header, footer, dan halaman lain tidak berubah.
- [ ] Rumus dan contoh mini benar (6 cara dan 3 cara).
- [ ] Tes routing yang ada tetap lulus.

## Detail teknis
- Bagian dipecah ke `src/components/home/` (HomeHero, HomeIntro, HomeSummary, HomeFeatures, HomeCta) lalu dirakit di `index.tsx`.
- Ikon dari `lucide-react` (sudah terpasang). Tidak ada paket baru.
- `head()` Beranda dipertahankan, ditambah og:type dan twitter:card.
