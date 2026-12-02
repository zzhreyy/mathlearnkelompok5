import { describe, expect, it } from "vitest";
import { soalKombinasi, soalPermutasi } from "@/lib/contoh-soal";

const urutanNomor = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

describe("konten Contoh Soal", () => {
  it("memuat tepat 10 soal Permutasi bernomor 1 sampai 10", () => {
    expect(soalPermutasi).toHaveLength(10);
    expect(soalPermutasi.map((soal) => soal.number)).toEqual(urutanNomor);
  });

  it("memuat tepat 10 soal Kombinasi bernomor 1 sampai 10", () => {
    expect(soalKombinasi).toHaveLength(10);
    expect(soalKombinasi.map((soal) => soal.number)).toEqual(urutanNomor);
  });

  it("setiap soal memiliki pertanyaan, langkah, rumus, dan jawaban", () => {
    const semuaSoal = [...soalPermutasi, ...soalKombinasi];

    expect(
      semuaSoal.every(
        (soal) =>
          soal.question.length > 0 &&
          soal.steps.length > 0 &&
          soal.formula.length > 0 &&
          soal.answer.length > 0,
      ),
    ).toBe(true);
  });
});
