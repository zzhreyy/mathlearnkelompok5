# Rencana Tahap 6 — Kuis Interaktif Permutasi dan Kombinasi

## Tujuan
Mengembangkan hanya halaman `/kuis` menjadi kuis pilihan ganda yang dapat dimainkan dan dinilai, dengan pembahasan setelah kuis selesai.

## Yang akan dibuat
1. **Menu kategori** untuk Kuis Permutasi, Kuis Kombinasi, dan Kuis Campuran; setiap kategori berisi 10 soal. Kuis Campuran berisi 5 soal Permutasi dan 5 soal Kombinasi.
2. **Alur pengerjaan satu soal per tampilan** dengan empat pilihan A–D, progres 1–10, indikator nomor yang sudah/belum dijawab, serta tombol Sebelumnya dan Berikutnya. Jawaban dapat diubah sampai kuis diselesaikan.
3. **Pengacakan** urutan soal dan posisi pilihan saat kuis dimulai. Identitas jawaban benar tetap terikat pada pilihan yang sesuai meskipun urutannya berubah.
4. **Penilaian setelah pengumpulan**: 10 poin per jawaban benar, skor maksimum 100, jumlah benar dan salah. Jawaban kosong dihitung salah; sebelum selesai, tidak ada tanda benar/salah yang ditampilkan.
5. **Halaman hasil dan pembahasan** yang meninjau kesepuluh soal, pilihan pengguna, jawaban benar, status benar/salah, serta langkah penyelesaian.
6. **Ulangi Kuis** untuk memulai sesi baru dengan pengacakan baru, dan **Kembali ke Menu Kuis** untuk memilih kategori lain. Keduanya membersihkan jawaban dan skor sesi sebelumnya.

## Konten soal
- Siapkan 10 soal Permutasi, 10 soal Kombinasi, dan 10 soal Campuran, dengan variasi pemahaman konsep, pemilihan rumus, dan perhitungan.
- Gunakan cakupan dan notasi dari Materi, Contoh Soal, serta rumus yang telah dipakai Kalkulator; tidak memasukkan topik di luar Permutasi dan Kombinasi.
- Setiap soal memiliki tepat empat opsi, satu jawaban benar, dan pembahasan yang memeriksa alasan pemilihan konsep serta perhitungan.
- Data soal disimpan terstruktur agar teks, opsi, kunci, dan pembahasan dapat diperiksa terpisah dari tampilannya.

## Halaman dan tampilan
- Ganti placeholder pada `/kuis` dengan menu kategori, tampilan pengerjaan, dan tampilan hasil sesuai tahap sesi.
- Pertahankan `PageHeader`, metadata halaman, `PageNav`, header, footer, token visual, dan komponen tombol/kartu yang sudah tersedia.
- Gunakan komponen UI MathLearn; buat indikator progres dan pilihan jawaban mudah dibaca, dapat dioperasikan dengan keyboard, dan tidak meluber di HP.
- Tidak mengubah Beranda, Materi, Contoh Soal, Kalkulator, Video, Tentang, atau navigasi global.

## Pengujian
- Pastikan setiap kategori memiliki tepat 10 soal dan setiap soal memiliki empat opsi serta satu kunci yang cocok.
- Uji pengacakan soal dan opsi tanpa kehilangan atau mengubah kunci jawaban.
- Uji pemilihan dan perubahan jawaban, navigasi sebelumnya/berikutnya, progres, dan ketiadaan umpan balik benar/salah sebelum selesai.
- Uji penilaian dengan jawaban benar, salah, dan kosong; verifikasi 10 poin per jawaban benar dan skor maksimum 100.
- Uji tampilan hasil lengkap, pengulangan dengan state bersih dan urutan baru, serta kembali ke menu.
- Jalankan tes data/penilaian dan tes interaksi halaman; periksa tampilan HP dan laptop.

## Detail teknis
- Pertahankan satu route per halaman; isi soal statis dan fungsi pengacakan/penilaian ditempatkan pada modul kuis, sementara interaksi berada di komponen halaman Kuis.
- Gunakan state lokal React selama satu sesi—tanpa database, autentikasi, atau dependensi baru.
- Fungsi pengacakan dibuat dapat diuji dengan sumber acak yang dapat dikendalikan saat tes; skor dihitung dari ID jawaban benar, bukan posisi opsi.
- Perhitungan soal dibuat dengan nilai yang dapat dicek menggunakan helper BigInt yang sudah ada, tanpa mengubah halaman atau fungsi Kalkulator.