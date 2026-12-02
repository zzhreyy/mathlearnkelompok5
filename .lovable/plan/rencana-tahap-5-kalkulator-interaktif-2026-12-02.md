# Rencana Tahap 5 — Kalkulator Interaktif

## Tujuan
Mengganti placeholder di halaman Kalkulator dengan alat Permutasi dan Kombinasi yang memvalidasi masukan, menghitung secara akurat menggunakan `BigInt`, dan menjelaskan langkah penyelesaiannya. Cakupan terbatas pada halaman Kalkulator serta logika dan tes yang mendukungnya.

## Rencana implementasi
1. **Halaman Kalkulator** — pertahankan judul dan metadata halaman, lalu ganti placeholder dengan antarmuka kalkulator. Header, footer, navigasi, Beranda, Materi, Contoh Soal, Kuis, dan Video tidak diubah.
2. **Pilihan hitung** — sediakan pilihan Permutasi/Kombinasi yang mudah dibedakan dan tampilkan penjelasan singkat bahwa Permutasi memperhatikan urutan, sedangkan Kombinasi tidak. Tampilkan rumus yang sesuai pilihan.
3. **Masukan dan kontrol** — buat kolom `n` dan `r`, tombol **Hitung**, serta tombol **Reset**. Gunakan label yang jelas dan kontrol dari sistem desain MathLearn; tata letak menyesuaikan layar kecil dan laptop.
4. **Validasi** — sebelum menghitung, pastikan kedua nilai terisi dan merupakan bilangan bulat nonnegatif; tolak `r > n` dengan pesan yang mudah dipahami. Terima nilai sebagai digit teks sebelum dikonversi ke `BigInt`, agar nilai tidak kehilangan presisi. Kasus `n = 0, r = 0` menghasilkan `1` untuk kedua jenis hitung. Reset mengosongkan masukan, hasil, dan pesan kesalahan serta mengembalikan pilihan awal.
5. **Hasil dan langkah** — setelah tombol **Hitung** ditekan, tampilkan jenis perhitungan, rumus, substitusi `n` dan `r`, penyederhanaan/perkalian bertahap, lalu jawaban akhir. Langkah produk ditulis eksplisit untuk jumlah faktor yang wajar dan diringkas bila terlalu panjang agar hasil besar tetap mudah dibaca.
6. **Perhitungan presisi** — tambahkan logika kalkulator berbasis `BigInt` tanpa mengubah fungsi angka yang telah dipakai halaman Materi. Permutasi dihitung sebagai produk `r` faktor; kombinasi memakai simetri `C(n,r) = C(n,n-r)` untuk mengurangi jumlah langkah, dengan pembagian eksak.
7. **Tes dan pemeriksaan** — uji hasil konkret `P(5,3) = 60`, `C(5,3) = 10`, hasil `1` untuk `n = 0, r = 0`, serta hasil bilangan besar yang harus cocok persis. Uji juga nilai kosong, bukan bilangan bulat/nonnegatif, `r > n`, pergantian jenis hitung, dan Reset. Periksa tampilan serta penggunaan kalkulator pada lebar HP dan laptop.

## Batasan
Tidak menambahkan kalkulator lain, kuis, database, login, atau autentikasi; tidak mengubah halaman lain maupun navigasi bersama.

## Detail teknis
Pertahankan TanStack Start dan pola satu berkas route per halaman. Gunakan komponen UI yang sudah tersedia, token warna dan font MathLearn, serta `BigInt` dari masukan teks agar nilai dan hasil tidak melewati presisi `Number`. Tes logika ditempatkan dekat tes kombinatorika yang sudah ada.
