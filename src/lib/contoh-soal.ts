export interface ContohSoal {
  readonly number: number;
  readonly title: string;
  readonly question: string;
  readonly steps: readonly string[];
  readonly formula: string;
  readonly answer: string;
}

export const soalPermutasi = [
  {
    number: 1,
    title: "Permutasi Soal 1",
    question:
      "Dari 5 orang calon, akan dipilih 3 orang untuk menjadi ketua, sekretaris, dan bendahara. Ada berapa susunan pengurus yang mungkin?",
    steps: [
      "jabatan berbeda berarti urutan diperhatikan, jadi pakai permutasi dengan n = 5 dan r = 3.",
    ],
    formula: "P (5, 3) = 5! / (5 – 3)! = 5! / 2! = 5 × 4 × 3",
    answer: "60 susunan",
  },
  {
    number: 2,
    title: "Permutasi Soal 2",
    question:
      "Ada 8 peserta lomba lari. Berapa banyak kemungkinan susunan juara 1, juara 2, dan juara 3?",
    steps: ["peringkat berbeda berarti urutan diperhatikan, jadi n = 8 dan r = 3."],
    formula: "P (8, 3) = 8! / 5! = 8 × 7 × 6",
    answer: "336 susunan",
  },
  {
    number: 3,
    title: "Permutasi Soal 3",
    question:
      "Dari angka 1, 2, 3, 4, 5, 6 akan dibuat bilangan 4 angka yang semua angkanya berbeda. Ada berapa bilangan yang bisa dibuat?",
    steps: [
      "urutan angka menentukan bilangan (1234 berbeda dengan 4321) dan angka tidak boleh berulang, jadi n = 6 dan r = 4.",
    ],
    formula: "P (6, 4) = 6! / 2! = 6 × 5 × 4 × 3",
    answer: "360 bilangan",
  },
  {
    number: 4,
    title: "Permutasi Soal 4",
    question:
      "Sebuah kata sandi terdiri dari 4 angka berbeda yang dipilih dari angka 0 sampai 9. Berapa banyak kata sandi yang dapat dibuat?",
    steps: ["urutan berpengaruh dan angka tidak berulang, jadi n = 10 dan r = 4."],
    formula: "P(10, 4) = 10! / 6! = 10 × 9 × 8 × 7",
    answer: "5.040 kata sandi",
  },
  {
    number: 5,
    title: "Permutasi Soal 5",
    question:
      "Ada 5 buku berbeda yang akan disusun berjajar di sebuah rak. Ada berapa cara menyusunnya?",
    steps: ["semua buku dipakai, jadi r = n = 5. Permutasi n unsur dari n unsur sama dengan n!."],
    formula: "P(5, 5) = 5! = 5 × 4 × 3 × 2 × 1",
    answer: "120 cara",
  },
  {
    number: 6,
    title: "Permutasi Soal 6 (unsur sama)",
    question: "Ada berapa cara menyusun huruf pada kata BANANA?",
    steps: [
      "n = 6 huruf. Huruf A muncul 3 kali, N muncul 2 kali, B muncul 1 kali, jadi pakai permutasi unsur sama.",
    ],
    formula: "P = 6! / (3! × 2! × 1!) = 720 / 12",
    answer: "60 cara",
  },
  {
    number: 7,
    title: "Permutasi Soal 7 (unsur sama)",
    question: "Ada berapa cara menyusun huruf pada kata MATEMATIKA?",
    steps: [
      "n = 10 huruf. M muncul 2 kali, A muncul 3 kali, T muncul 2 kali, sedangkan E, I, dan K masing-masing 1 kali.",
    ],
    formula: "P = 10! / (2! × 3! × 2!) = 3.628.800 / 24",
    answer: "151.200 cara",
  },
  {
    number: 8,
    title: "Permutasi Soal 8 (siklis)",
    question: "Lima orang duduk mengelilingi meja bundar. Ada berapa cara mereka dapat duduk?",
    steps: ["posisi duduk melingkar, jadi pakai permutasi siklis dengan n = 5."],
    formula: "P = (n − 1)! = 4! = 4 × 3 × 2 × 1",
    answer: "24 cara",
  },
  {
    number: 9,
    title: "Permutasi Soal 9 (siklis)",
    question:
      "Enam anak duduk mengelilingi meja bundar untuk belajar kelompok. Ada berapa susunan duduk yang berbeda?",
    steps: ["susunan melingkar, jadi permutasi siklis dengan n = 6."],
    formula: "P = (6 − 1)! = 5! = 5 × 4 × 3 × 2 × 1",
    answer: "120 cara",
  },
  {
    number: 10,
    title: "Permutasi Soal 10 (kaidah pengisian tempat)",
    question:
      "Dari angka 1, 2, 3, 4, 5 akan dibuat bilangan genap 3 angka dengan angka-angka berbeda. Ada berapa bilangan yang bisa dibuat?",
    steps: [
      "isi tempat satuan lebih dulu karena syaratnya genap. Satuan: 2 pilihan (2 atau 4).",
      "Ratusan: tersisa 4 angka. Puluhan: tersisa 3 angka.",
    ],
    formula: "banyak bilangan = 4 × 3 × 2 (ratusan × puluhan × satuan)",
    answer: "24 bilangan",
  },
] as const satisfies readonly ContohSoal[];

export const soalKombinasi = [
  {
    number: 1,
    title: "Kombinasi Soal 1",
    question:
      "Dari 6 siswa akan dipilih 3 siswa untuk mengikuti lomba cerdas cermat. Ada berapa cara memilih tim tersebut?",
    steps: [
      "hanya memilih anggota tim, urutan tidak diperhatikan, jadi pakai kombinasi dengan n = 6 dan r = 3.",
    ],
    formula: "C (6, 3) = 6! / (3! × 3!) = (6 × 5 × 4) / (3 × 2 × 1) = 120 / 6",
    answer: "20 cara",
  },
  {
    number: 2,
    title: "Kombinasi Soal 2",
    question:
      "Di sebuah pertemuan ada 10 orang. Setiap dua orang saling bersalaman satu kali. Berapa banyak jabat tangan yang terjadi?",
    steps: [
      "salaman A dengan B sama dengan salaman B dengan A, jadi urutan tidak penting. Pilih 2 orang dari 10, n = 10 dan r = 2.",
    ],
    formula: "C (10, 2) = 10! / (2! × 8!) = (10 × 9) / 2",
    answer: "45 jabat tangan",
  },
  {
    number: 3,
    title: "Kombinasi Soal 3",
    question:
      "Dari 7 buku berbeda akan dipilih 4 buku untuk dibawa liburan. Ada berapa cara memilihnya?",
    steps: ["buku yang dipilih tidak perlu diurutkan, jadi n = 7 dan r = 4."],
    formula: "C (7, 4) = 7! / (4! × 3!) = (7 × 6 × 5) / (3 × 2 × 1) = 210 / 6",
    answer: "35 cara",
  },
  {
    number: 4,
    title: "Kombinasi Soal 4",
    question:
      "Suatu tim basket beranggotakan 5 pemain dipilih dari 8 pemain yang tersedia. Ada berapa cara membentuk tim tersebut?",
    steps: ["posisi pemain tidak ditentukan, jadi pakai kombinasi dengan n = 8 dan r = 5."],
    formula: "C (8, 5) = 8! / (5! × 3!) = (8 × 7 × 6) / (3 × 2 × 1) = 336 / 6",
    answer: "56 cara",
  },
  {
    number: 5,
    title: "Kombinasi Soal 5",
    question:
      "Dari 10 soal ujian, siswa diminta mengerjakan 7 soal saja. Ada berapa cara memilih soal yang dikerjakan?",
    steps: [
      "n = 10 dan r = 7. Memilih 7 soal untuk dikerjakan sama saja dengan memilih 3 soal untuk ditinggalkan, jadi C (10, 7) = C (10, 3).",
    ],
    formula: "C (10, 3) = 10! / (3! × 7!) = (10 × 9 × 8) / (3 × 2 × 1) = 720 / 6",
    answer: "120 cara",
  },
  {
    number: 6,
    title: "Kombinasi Soal 6 (gabungan)",
    question:
      "Sebuah kelompok terdiri dari 4 siswa putra dan 3 siswa putri. Akan dipilih 2 putra dan 2 putri untuk menjadi panitia. Ada berapa cara memilihnya?",
    steps: [
      "hitung pilihan putra dan pilihan putri secara terpisah, lalu kalikan karena keduanya terjadi bersamaan.",
    ],
    formula: "C (4, 2) × C (3, 2) = 6 × 3",
    answer: "18 cara",
  },
  {
    number: 7,
    title: "Kombinasi Soal 7 (gabungan)",
    question:
      "Dari 5 pria dan 4 wanita akan dibentuk tim beranggotakan 4 orang yang terdiri dari 2 pria dan 2 wanita. Ada berapa cara membentuk tim?",
    steps: ["pilih 2 pria dari 5 dan 2 wanita dari 4, lalu kalikan."],
    formula: "C (5, 2) × C (4, 2) = 10 × 6",
    answer: "60 cara",
  },
  {
    number: 8,
    title: "Kombinasi Soal 8 (paling sedikit)",
    question:
      "Dari 4 putra dan 3 putri akan dipilih 3 orang. Ada berapa cara memilih jika paling sedikit terdapat 1 putri?",
    steps: [
      "hitung semua kemungkinan, lalu kurangi dengan kemungkinan yang tidak memenuhi syarat (tidak ada putri sama sekali, yaitu 3 putra semua).",
    ],
    formula: "C(7, 3) – C(4, 3) = 35 – 4",
    answer: "31 cara",
  },
  {
    number: 9,
    title: "Kombinasi Soal 9 (geometri)",
    question:
      "Terdapat 6 titik pada sebuah bidang dan tidak ada tiga titik yang segaris. Berapa banyak garis lurus yang dapat dibuat dengan menghubungkan dua titik?",
    steps: ["garis AB sama dengan garis BA, jadi urutan tidak penting. Pilih 2 titik dari 6."],
    formula: "C(6, 2) = 6! / (2! × 4!) = (6 × 5) / 2",
    answer: "15 garis",
  },
  {
    number: 10,
    title: "Kombinasi Soal 10 (bandingkan dengan permutasi)",
    question:
      "Dari 9 anggota OSIS akan dipilih 3 orang sebagai panitia tanpa pembagian jabatan. Ada berapa cara memilihnya? Bandingkan jika ketiganya diberi jabatan berbeda.",
    steps: [
      "tanpa jabatan, urutan tidak penting, jadi kombinasi.",
      "Dengan jabatan berbeda, urutan penting, jadi permutasi.",
    ],
    formula: "C(9, 3) = 9! / (3! × 6!) = (9 × 8 × 7) / 6 = 84, sedangkan P(9, 3) = 9 × 8 × 7 = 504",
    answer: "84 cara (tanpa jabatan), 504 cara (dengan jabatan)",
  },
] as const satisfies readonly ContohSoal[];
