# Rencana Tahap 4 — Halaman Contoh Soal Permutasi dan Kombinasi

## Tujuan
Mengembangkan hanya halaman `/contoh-soal` dengan 20 soal dari dokumen Word yang dilampirkan: 10 soal Permutasi dan 10 soal Kombinasi. Hasil pembacaan dokumen menampilkan seluruh soal, langkah, rumus, perhitungan, serta jawaban akhir; tidak ada bagian soal yang perlu ditebak.

## Yang akan dibuat
1. **Dua kategori melalui tab** Permutasi dan Kombinasi, masing-masing berisi soal bernomor 1–10.
2. **Kartu untuk setiap soal** yang selalu menampilkan judul dan pertanyaan. Tombol per kartu membuka atau menyembunyikan pembahasan.
3. **Pembahasan lengkap** memuat langkah, rumus/perhitungan, dan jawaban akhir sesuai dokumen. Jawaban akhir diberi penanda visual tersendiri.
4. **Navigasi soal** dengan pilihan nomor 1–10 serta tombol sebelumnya/berikutnya untuk menuju kartu terkait.
5. **Tampilan adaptif** agar tab, kartu, rumus panjang, dan navigasi tetap terbaca di HP maupun laptop.

## Sumber dan batas konten
- Salin tepat 20 soal dari dokumen, mempertahankan kalimat, angka, urutan langkah, simbol/rumus, hasil perhitungan, dan jawaban akhirnya.
- Tidak menambah soal, tidak meringkas pembahasan, dan tidak mengoreksi atau mengarang isi.
- Jika saat penyusunan ditemukan bagian yang berbeda dari hasil pembacaan dokumen, tandai untuk diperiksa dan jangan menebaknya.
- Tidak menambahkan materi, kalkulator, kuis, database, atau autentikasi.

## Halaman dan tampilan
- Ganti placeholder pada halaman Contoh Soal dengan tab dan kartu soal.
- Pertahankan `PageHeader`, metadata halaman, header, footer, navigasi global, serta token warna dan tipografi MathLearn.
- Gunakan komponen tab dan tombol yang sudah tersedia. Sajikan notasi matematika dengan pola HTML/CSS yang konsisten dengan komponen rumus MathLearn, tanpa pustaka matematika baru.
- Jangan mengubah Beranda, Materi, atau halaman lain.

## Pengujian
- Pastikan tiap tab memuat tepat 10 soal bernomor 1–10.
- Uji perpindahan tab, buka/tutup pembahasan, navigasi nomor dan sebelumnya/berikutnya.
- Bandingkan seluruh 20 pertanyaan dan pembahasannya dengan dokumen sumber; cek tampilan di lebar HP dan laptop.
- Jalankan tes halaman/routing yang relevan dan pastikan halaman lain tidak berubah.

## Detail teknis
- Pertahankan satu route per halaman; isi 20 soal disimpan sebagai data statis terstruktur agar teks sumber dan komponennya tetap terpisah.
- Gunakan komponen UI Tabs dan Button yang sudah ada, serta pola `Frac`/`Formula` yang telah dipakai pada Materi bila sesuai dengan notasi sumber.
- Tidak diperlukan layanan backend atau dependensi baru.
