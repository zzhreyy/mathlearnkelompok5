# Rencana Tahap 3 — Halaman Materi Pembelajaran

Hanya `/materi` yang dikembangkan. Beranda, header, footer, dan halaman lain tidak diubah. Tanpa database, login, kalkulator, atau kuis.

## Tata letak halaman

```text
PageHeader (judul + deskripsi, sudah ada)
+---------------------------+---------------------------------+
| Daftar Isi (sticky, kiri) | 1. Pengantar Materi             |
| 1 Pengantar               | 2. Pengertian Permutasi         |
| 2 Pengertian Permutasi    | 3. Rumus Permutasi              |
| 3 Rumus Permutasi         | 4. Pengertian Kombinasi         |
| 4 Pengertian Kombinasi    | 5. Rumus Kombinasi              |
| 5 Rumus Kombinasi         | 6. Perbedaan P & K              |
| 6 Perbedaan               |                                 |
+---------------------------+---------------------------------+
Tombol Sebelumnya (Beranda) / Berikutnya (Contoh Soal)
```

- Laptop (≥1024px): daftar isi menempel di kiri, bagian aktif tersorot saat digulir.
- HP: daftar isi dapat dibuka/ditutup di atas konten; tiap bagian punya tautan "kembali ke daftar isi".
- Lebar teks dibatasi (~70 karakter) agar nyaman dibaca; jarak antarbagian lega.

## Isi tiap bagian

1. **Pengantar** — kaidah pencacahan; permutasi = menyusun (urutan penting), kombinasi = memilih (urutan tidak penting). Tujuan: menghitung banyak cara tanpa mendaftar satu per satu, dasar peluang, dipakai di ilmu komputer (kata sandi, jadwal, tim).
2. **Pengertian Permutasi** — susunan r objek dari n objek berbeda dengan urutan diperhatikan. Ilustrasi huruf A, B, C disusun 2: AB, BA, AC, CA, BC, CB = 6. Pengenalan faktorial: n! = n×(n−1)×…×1, 0! = 1, contoh 5! = 120.
3. **Rumus Permutasi** — kotak rumus P(n,r) = n! / (n−r)!; keterangan n, r, !, syarat 0 ≤ r ≤ n. Langkah pakai: tentukan n dan r → pastikan urutan penting → substitusi → sederhanakan faktorial. Contoh: ketua, sekretaris, bendahara dari 5 orang: P(5,3) = 5!/2! = 5×4×3 = 60. Catatan P(n,n) = n!.
4. **Pengertian Kombinasi** — pemilihan r objek dari n tanpa memperhatikan urutan. Ilustrasi A, B, C pilih 2: {A,B}, {A,C}, {B,C} = 3; AB dan BA dianggap sama. Hubungan: C(n,r) = P(n,r) / r!.
5. **Rumus Kombinasi** — kotak rumus C(n,r) = n! / (r!(n−r)!); keterangan simbol, notasi lain (nCr, binomial). Langkah pakai sama. Contoh: 3 anggota tim dari 5 orang: C(5,3) = 5!/(3!·2!) = 120/12 = 10. Sifat C(n,r) = C(n,n−r), C(n,0) = C(n,n) = 1.
6. **Perbedaan** — tabel: urutan, kata kunci (menyusun/jabatan/peringkat vs memilih/tim/kelompok), rumus, hasil untuk n=5 r=3 (60 vs 10), contoh. Contoh sederhana masing-masing. Panduan "kapan memakai": pertanyaan kunci "Jika urutan ditukar, apakah hasilnya berbeda?" Ya → Permutasi, Tidak → Kombinasi.

Semua angka dicek ulang: P(3,2)=6, C(3,2)=3, P(5,3)=60, C(5,3)=10, 5!=120.

## Desain
- Memakai warna, font, dan kartu yang sudah ada: judul Fraunces, isi Plus Jakarta Sans, rumus JetBrains Mono.
- Rumus tampil sebagai pecahan bertumpuk (pembilang di atas garis, penyebut di bawah) dalam kotak berlatar kisi, bukan teks miring satu baris.
- Kotak "Contoh", "Catatan", dan "Ingat" dengan sorotan kuning stabilo.
- Tabel perbandingan dapat digeser ke samping di HP tanpa merusak halaman.

## Detail teknis
- `src/routes/materi.tsx`: ganti PlaceholderSection dengan isi materi; head() tetap.
- Komponen baru di `src/components/materi/`: `MateriToc.tsx` (daftar isi + IntersectionObserver untuk bagian aktif), `MateriSection.tsx` (pembungkus bagian bernomor dengan id anchor), `Formula.tsx` (pecahan bertumpuk dengan HTML/CSS, tanpa pustaka tambahan), `Callout.tsx`, `ComparisonTable.tsx`, dan `sections/*.tsx` untuk enam bagian.
- Tombol Sebelumnya/Berikutnya diambil dari `nav-links.ts` seperti sebelumnya (dipisah dari PlaceholderSection menjadi komponen kecil `PageNav`, PlaceholderSection tetap memakainya sehingga halaman lain tidak berubah tampilan).
- Gulir ke anchor memakai `scroll-margin-top` agar judul tidak tertutup header sticky.
- Tes: tambah tes kecil untuk fungsi faktorial/P/C yang dipakai menghasilkan angka contoh (nilai di atas), dan perbarui tes routing agar memeriksa enam judul bagian.

## Checklist pengujian
- [ ] Enam bagian tampil berurutan; daftar isi melompat ke bagian yang benar.
- [ ] Sorotan daftar isi mengikuti posisi gulir di laptop.
- [ ] Rumus terbaca jelas di 375px dan 1280px; tidak ada gulir horizontal halaman.
- [ ] Tabel perbandingan terbaca di HP.
- [ ] Semua angka contoh benar.
- [ ] Beranda, header, footer, dan halaman lain tidak berubah.
