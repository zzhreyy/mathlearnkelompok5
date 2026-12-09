export type QuizCategory = "permutation" | "combination" | "mixed";
export type QuizMathType = Exclude<QuizCategory, "mixed">;

export interface QuizChoice {
  readonly id: string;
  readonly text: string;
}

export interface QuizQuestion {
  readonly id: string;
  readonly type: QuizMathType;
  readonly prompt: string;
  readonly choices: readonly QuizChoice[];
  readonly correctChoiceId: string;
  readonly explanation: readonly string[];
}

export type QuizAnswers = Readonly<Record<string, string>>;

export interface QuizScore {
  readonly correct: number;
  readonly incorrect: number;
  readonly points: number;
  readonly total: number;
}

export const QUIZ_QUESTION_COUNT = 10;
export const QUIZ_POINTS_PER_QUESTION = 10;

type OptionIndex = 0 | 1 | 2 | 3;
type OptionTexts = readonly [string, string, string, string];

function makeQuestion(
  id: string,
  type: QuizMathType,
  prompt: string,
  options: OptionTexts,
  correctIndex: OptionIndex,
  explanation: readonly string[],
): QuizQuestion {
  const choices = options.map((text, index) => ({ id: `${id}-option-${index}`, text }));
  const correctChoice = choices[correctIndex];

  if (!correctChoice) throw new Error(`Kunci jawaban tidak tersedia untuk ${id}.`);

  return { id, type, prompt, choices, correctChoiceId: correctChoice.id, explanation };
}

export const quizQuestionBanks = {
  permutation: [
    makeQuestion(
      "permutation-01",
      "permutation",
      "Dari 5 calon dipilih ketua, sekretaris, dan bendahara. Berapa susunan pengurus yang mungkin?",
      ["10 susunan", "15 susunan", "60 susunan", "125 susunan"],
      2,
      [
        "Ketiga jabatan berbeda, sehingga urutan pemilihan berpengaruh dan digunakan permutasi.",
        "P(5, 3) = 5 × 4 × 3 = 60 susunan.",
      ],
    ),
    makeQuestion(
      "permutation-02",
      "permutation",
      "Tujuh peserta akan menempati juara pertama dan kedua. Berapa susunan juara yang mungkin?",
      ["21 susunan", "42 susunan", "49 susunan", "14 susunan"],
      1,
      [
        "Juara pertama dan kedua adalah posisi yang berbeda, jadi urutan diperhatikan.",
        "P(7, 2) = 7 × 6 = 42 susunan.",
      ],
    ),
    makeQuestion(
      "permutation-03",
      "permutation",
      "Dari angka 0 sampai 5 dibuat kode tiga angka tanpa pengulangan. Karena berupa kode, angka 0 boleh berada di awal. Berapa banyak kode yang dapat dibuat?",
      ["20 kode", "120 kode", "216 kode", "36 kode"],
      1,
      [
        "Kode memiliki tiga posisi berbeda dan angka tidak boleh berulang, sehingga urutan berpengaruh.",
        "P(6, 3) = 6 × 5 × 4 = 120 kode.",
      ],
    ),
    makeQuestion(
      "permutation-04",
      "permutation",
      "Enam buku berbeda disusun berjajar di rak. Berapa susunan yang mungkin?",
      ["120 susunan", "360 susunan", "720 susunan", "5.040 susunan"],
      2,
      [
        "Semua enam buku digunakan dan posisi berjajar berbeda, jadi banyak susunan adalah 6!.",
        "6! = 6 × 5 × 4 × 3 × 2 × 1 = 720 susunan.",
      ],
    ),
    makeQuestion(
      "permutation-05",
      "permutation",
      "Dari 8 finalis ditentukan juara pertama, kedua, dan ketiga. Berapa urutan juara yang mungkin?",
      ["56 urutan", "336 urutan", "512 urutan", "3.360 urutan"],
      1,
      [
        "Peringkat juara berbeda, maka urutan penting dan digunakan P(8, 3).",
        "P(8, 3) = 8 × 7 × 6 = 336 urutan.",
      ],
    ),
    makeQuestion(
      "permutation-06",
      "permutation",
      "Kata sandi terdiri dari 4 angka berbeda yang dipilih dari 0 sampai 9. Berapa kata sandi yang dapat dibuat?",
      ["504 kata sandi", "5.040 kata sandi", "10.000 kata sandi", "1.000 kata sandi"],
      1,
      [
        "Kata sandi memiliki empat posisi, angka tidak berulang, dan angka 0 boleh menjadi angka pertama.",
        "P(10, 4) = 10 × 9 × 8 × 7 = 5.040 kata sandi.",
      ],
    ),
    makeQuestion(
      "permutation-07",
      "permutation",
      "Tujuh orang duduk mengelilingi meja bundar. Berapa susunan duduk yang berbeda?",
      ["120 susunan", "720 susunan", "5.040 susunan", "42 susunan"],
      1,
      [
        "Pada susunan melingkar, rotasi yang sama dihitung satu kali; gunakan permutasi siklis.",
        "(7 − 1)! = 6! = 720 susunan.",
      ],
    ),
    makeQuestion(
      "permutation-08",
      "permutation",
      "Berapa banyak susunan berbeda yang dapat dibentuk dari huruf-huruf pada kata MAMA?",
      ["4 susunan", "6 susunan", "12 susunan", "24 susunan"],
      1,
      [
        "Ada 4 huruf dengan M muncul 2 kali dan A muncul 2 kali, sehingga pengulangan dibagi dengan 2! dan 2!.",
        "4! ÷ (2! × 2!) = 24 ÷ 4 = 6 susunan.",
      ],
    ),
    makeQuestion(
      "permutation-09",
      "permutation",
      "Dari 9 anggota akan dipilih ketua dan wakil ketua. Berapa pasangan jabatan yang mungkin?",
      ["18 pasangan", "36 pasangan", "72 pasangan", "81 pasangan"],
      2,
      [
        "Ketua dan wakil ketua memiliki jabatan berbeda, jadi pemilihannya memperhatikan urutan.",
        "P(9, 2) = 9 × 8 = 72 pasangan.",
      ],
    ),
    makeQuestion(
      "permutation-10",
      "permutation",
      "Dari 6 angka berbeda dipilih 4 angka untuk disusun berurutan. Berapa susunan yang dapat dibuat?",
      ["120 susunan", "180 susunan", "360 susunan", "720 susunan"],
      2,
      [
        "Empat angka disusun berurutan tanpa pengulangan, sehingga digunakan permutasi P(6, 4).",
        "P(6, 4) = 6 × 5 × 4 × 3 = 360 susunan.",
      ],
    ),
  ],
  combination: [
    makeQuestion(
      "combination-01",
      "combination",
      "Dari 6 siswa dipilih 3 siswa untuk menjadi satu tim tanpa jabatan. Berapa tim yang dapat dibentuk?",
      ["18 tim", "20 tim", "60 tim", "120 tim"],
      1,
      [
        "Anggota tim tidak memiliki urutan atau jabatan, sehingga digunakan kombinasi.",
        "C(6, 3) = 6! ÷ (3! × 3!) = 20 tim.",
      ],
    ),
    makeQuestion(
      "combination-02",
      "combination",
      "Dari 8 buku berbeda akan dipilih 2 buku untuk dibawa. Berapa pilihan yang mungkin?",
      ["16 pilihan", "28 pilihan", "56 pilihan", "64 pilihan"],
      1,
      [
        "Yang dihitung adalah pasangan buku, bukan urutan pengambilannya.",
        "C(8, 2) = (8 × 7) ÷ (2 × 1) = 28 pilihan.",
      ],
    ),
    makeQuestion(
      "combination-03",
      "combination",
      "Dari 9 orang dipilih 4 orang untuk menjadi anggota panitia tanpa pembagian jabatan. Berapa panitia yang mungkin?",
      ["36 panitia", "84 panitia", "126 panitia", "3.024 panitia"],
      2,
      [
        "Panitia hanya ditentukan oleh anggotanya, sehingga urutan tidak diperhatikan.",
        "C(9, 4) = (9 × 8 × 7 × 6) ÷ 4! = 126 panitia.",
      ],
    ),
    makeQuestion(
      "combination-04",
      "combination",
      "Dari 10 soal, seorang mahasiswa memilih 8 soal untuk dikerjakan. Berapa cara memilihnya?",
      ["20 cara", "45 cara", "80 cara", "90 cara"],
      1,
      [
        "Urutan soal yang dipilih tidak berpengaruh. Dengan simetri kombinasi, C(10, 8) = C(10, 2).",
        "C(10, 2) = (10 × 9) ÷ 2 = 45 cara.",
      ],
    ),
    makeQuestion(
      "combination-05",
      "combination",
      "Dari 4 putra dan 3 putri dipilih 3 orang dengan syarat paling sedikit 1 putri. Berapa pilihan yang memenuhi syarat?",
      ["24 pilihan", "28 pilihan", "31 pilihan", "35 pilihan"],
      2,
      [
        "Hitung semua pilihan 3 orang, lalu kurangi pilihan yang seluruhnya putra.",
        "C(7, 3) − C(4, 3) = 35 − 4 = 31 pilihan.",
      ],
    ),
    makeQuestion(
      "combination-06",
      "combination",
      "Dari 4 putra dan 3 putri dipilih 2 putra dan 1 putri untuk menjadi panitia. Berapa cara memilihnya?",
      ["12 cara", "18 cara", "24 cara", "36 cara"],
      1,
      [
        "Pilih 2 dari 4 putra dan 1 dari 3 putri; kedua pilihan terjadi bersama sehingga hasilnya dikalikan.",
        "C(4, 2) × C(3, 1) = 6 × 3 = 18 cara.",
      ],
    ),
    makeQuestion(
      "combination-07",
      "combination",
      "Pada bidang terdapat 8 titik dan tidak ada tiga titik yang segaris. Berapa garis yang dapat dibentuk dengan menghubungkan dua titik?",
      ["8 garis", "16 garis", "28 garis", "56 garis"],
      2,
      [
        "Setiap garis ditentukan oleh dua titik; pasangan AB dan BA adalah garis yang sama.",
        "C(8, 2) = (8 × 7) ÷ 2 = 28 garis.",
      ],
    ),
    makeQuestion(
      "combination-08",
      "combination",
      "Berapa cara memilih 0 objek dari 7 objek berbeda?",
      ["0 cara", "1 cara", "7 cara", "21 cara"],
      1,
      [
        "Memilih nol objek memiliki tepat satu hasil, yaitu tidak memilih objek apa pun.",
        "C(7, 0) = 7! ÷ (0! × 7!) = 1 cara.",
      ],
    ),
    makeQuestion(
      "combination-09",
      "combination",
      "Dari 6 siswa dipilih 4 siswa untuk mengikuti kegiatan. Berapa kelompok yang dapat dibentuk?",
      ["12 kelompok", "15 kelompok", "20 kelompok", "30 kelompok"],
      1,
      [
        "Kelompok tidak mempunyai susunan jabatan, jadi gunakan kombinasi.",
        "C(6, 4) = C(6, 2) = (6 × 5) ÷ 2 = 15 kelompok.",
      ],
    ),
    makeQuestion(
      "combination-10",
      "combination",
      "Rumus manakah yang digunakan untuk memilih 3 objek dari 5 objek berbeda jika urutan tidak diperhatikan?",
      ["P(5, 3) = 5 × 4 × 3", "C(5, 3) = 5! ÷ (3! × 2!)", "5 × 3", "5³"],
      1,
      [
        "Karena urutan tidak diperhatikan, gunakan rumus kombinasi, bukan permutasi.",
        "C(5, 3) = 5! ÷ (3! × (5 − 3)!) = 10 pilihan.",
      ],
    ),
  ],
  mixed: [
    makeQuestion(
      "mixed-01",
      "permutation",
      "Dari 6 finalis dipilih juara pertama, kedua, dan ketiga. Berapa urutan juara yang mungkin?",
      ["20 urutan", "60 urutan", "120 urutan", "216 urutan"],
      2,
      [
        "Peringkat berbeda sehingga urutan penting; gunakan permutasi.",
        "P(6, 3) = 6 × 5 × 4 = 120 urutan.",
      ],
    ),
    makeQuestion(
      "mixed-02",
      "combination",
      "Dari 8 mahasiswa dipilih 4 orang untuk satu kelompok belajar tanpa jabatan. Berapa kelompok yang dapat dibentuk?",
      ["28 kelompok", "56 kelompok", "70 kelompok", "1.680 kelompok"],
      2,
      [
        "Kelompok tidak membedakan urutan anggotanya, jadi gunakan kombinasi.",
        "C(8, 4) = (8 × 7 × 6 × 5) ÷ 4! = 70 kelompok.",
      ],
    ),
    makeQuestion(
      "mixed-03",
      "permutation",
      "Dari 10 peserta lomba ditentukan juara pertama dan kedua. Berapa susunan juara yang mungkin?",
      ["45 susunan", "90 susunan", "100 susunan", "20 susunan"],
      1,
      [
        "Juara pertama dan kedua adalah posisi berbeda, sehingga urutan diperhatikan.",
        "P(10, 2) = 10 × 9 = 90 susunan.",
      ],
    ),
    makeQuestion(
      "mixed-04",
      "combination",
      "Dari 9 orang dipilih 2 orang sebagai anggota delegasi tanpa jabatan. Berapa pilihan delegasi yang mungkin?",
      ["18 pilihan", "36 pilihan", "72 pilihan", "81 pilihan"],
      1,
      [
        "Kedua anggota delegasi setara, jadi urutan tidak diperhatikan.",
        "C(9, 2) = (9 × 8) ÷ 2 = 36 pilihan.",
      ],
    ),
    makeQuestion(
      "mixed-05",
      "permutation",
      "Lima orang duduk mengelilingi meja bundar. Berapa susunan duduk yang berbeda?",
      ["20 susunan", "24 susunan", "120 susunan", "60 susunan"],
      1,
      [
        "Susunan melingkar menggunakan permutasi siklis, karena rotasi yang sama dihitung satu kali.",
        "(5 − 1)! = 4! = 24 susunan.",
      ],
    ),
    makeQuestion(
      "mixed-06",
      "combination",
      "Dari 7 orang dipilih 2 orang untuk sebuah tim tanpa jabatan. Berapa tim yang mungkin?",
      ["14 tim", "21 tim", "35 tim", "42 tim"],
      1,
      [
        "Tim hanya ditentukan oleh dua anggotanya, sehingga urutan tidak berpengaruh.",
        "C(7, 2) = (7 × 6) ÷ 2 = 21 tim.",
      ],
    ),
    makeQuestion(
      "mixed-07",
      "permutation",
      "Dari 5 orang dipilih ketua dan sekretaris. Berapa susunan jabatan yang mungkin?",
      ["10 susunan", "20 susunan", "25 susunan", "120 susunan"],
      1,
      [
        "Ketua dan sekretaris adalah jabatan berbeda, jadi urutan pemilihan berpengaruh.",
        "P(5, 2) = 5 × 4 = 20 susunan.",
      ],
    ),
    makeQuestion(
      "mixed-08",
      "combination",
      "Dari 6 buku berbeda dipilih 4 buku untuk dipinjam. Berapa pilihan yang mungkin?",
      ["9 pilihan", "15 pilihan", "24 pilihan", "360 pilihan"],
      1,
      [
        "Buku yang dipilih tidak diurutkan; gunakan kombinasi.",
        "C(6, 4) = C(6, 2) = (6 × 5) ÷ 2 = 15 pilihan.",
      ],
    ),
    makeQuestion(
      "mixed-09",
      "permutation",
      "Dari 8 anggota dipilih ketua dan wakil ketua. Berapa pasangan jabatan yang mungkin?",
      ["28 pasangan", "56 pasangan", "64 pasangan", "16 pasangan"],
      1,
      [
        "Jabatan ketua dan wakil ketua berbeda, sehingga urutan penting.",
        "P(8, 2) = 8 × 7 = 56 pasangan.",
      ],
    ),
    makeQuestion(
      "mixed-10",
      "combination",
      "Dari 4 putri dan 5 putra dipilih 2 putri dan 1 putra. Berapa cara memilih kelompok tersebut?",
      ["20 cara", "30 cara", "40 cara", "60 cara"],
      1,
      [
        "Pilih 2 dari 4 putri dan 1 dari 5 putra; kalikan banyak pilihan kedua kelompok.",
        "C(4, 2) × C(5, 1) = 6 × 5 = 30 cara.",
      ],
    ),
  ],
} as const satisfies Record<QuizCategory, readonly QuizQuestion[]>;

function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const result = [...values];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const rawIndex = Math.floor(random() * (index + 1));
    const swapIndex = Math.max(0, Math.min(index, rawIndex));
    const current = result[index];
    const swap = result[swapIndex];
    if (current === undefined || swap === undefined) continue;
    result[index] = swap;
    result[swapIndex] = current;
  }

  return result;
}

export function createQuizSession(
  category: QuizCategory,
  random: () => number = Math.random,
): QuizQuestion[] {
  const questions = quizQuestionBanks[category].map((question) => ({
    ...question,
    choices: shuffle(question.choices, random),
  }));

  return shuffle(questions, random);
}

export function scoreQuiz(questions: readonly QuizQuestion[], answers: QuizAnswers): QuizScore {
  const correct = questions.reduce(
    (count, question) => (answers[question.id] === question.correctChoiceId ? count + 1 : count),
    0,
  );

  return {
    correct,
    incorrect: questions.length - correct,
    points: correct * QUIZ_POINTS_PER_QUESTION,
    total: questions.length,
  };
}