import { describe, expect, it } from "vitest";
import {
  calculateCombinatorics,
  validateCalculatorInputs,
} from "@/lib/calculator";

describe("validasi kalkulator", () => {
  it("menolak nilai n yang kosong", () => {
    expect(validateCalculatorInputs("", "0")).toEqual({
      valid: false,
      error: "Nilai n tidak boleh kosong.",
    });
  });

  it("menolak nilai r yang kosong", () => {
    expect(validateCalculatorInputs("0", " ")).toEqual({
      valid: false,
      error: "Nilai r tidak boleh kosong.",
    });
  });

  it("menolak n yang bukan bilangan bulat nonnegatif", () => {
    expect(validateCalculatorInputs("-1", "0").valid).toBe(false);
    expect(validateCalculatorInputs("2.5", "1").valid).toBe(false);
  });

  it("menolak r yang bukan bilangan bulat nonnegatif", () => {
    expect(validateCalculatorInputs("5", "-1").valid).toBe(false);
    expect(validateCalculatorInputs("5", "1.5").valid).toBe(false);
  });

  it("menolak r yang lebih besar dari n", () => {
    expect(validateCalculatorInputs("2", "3")).toEqual({
      valid: false,
      error: "Nilai r tidak boleh lebih besar dari n.",
    });
  });

  it("membaca masukan besar tanpa kehilangan presisi", () => {
    const parsed = validateCalculatorInputs("9007199254740993", "1");
    expect(parsed.valid).toBe(true);
    if (parsed.valid) expect(parsed.n).toBe(9007199254740993n);
  });
});

describe("perhitungan kalkulator", () => {
  it("menghitung P(5,3) = 60 dan menyertakan langkah", () => {
    const result = calculateCombinatorics("permutation", 5n, 3n);
    expect(result.value).toBe(60n);
    expect(result.steps).toContain("Jawaban akhir: 60");
    expect(result.steps).toContain("Langkah 3: 20 × 3 = 60");
  });

  it("menghitung C(5,3) = 10 dengan simetri", () => {
    const result = calculateCombinatorics("combination", 5n, 3n);
    expect(result.value).toBe(10n);
    expect(result.steps).toContain("Gunakan simetri: C(5, 3) = C(5, 2).");
  });

  it("menghasilkan 1 untuk P(0,0) dan C(0,0)", () => {
    expect(calculateCombinatorics("permutation", 0n, 0n).value).toBe(1n);
    expect(calculateCombinatorics("combination", 0n, 0n).value).toBe(1n);
  });

  it("menjaga hasil kombinasi besar tetap tepat", () => {
    expect(calculateCombinatorics("combination", 100n, 50n).value).toBe(
      100891344545564193334812497256n,
    );
  });

  it("menghitung permutasi dengan input di atas batas aman Number", () => {
    expect(calculateCombinatorics("permutation", 9007199254740993n, 1n).value).toBe(
      9007199254740993n,
    );
  });

  it("menolak parameter di luar syarat 0 ≤ r ≤ n", () => {
    expect(() => calculateCombinatorics("permutation", 2n, 3n)).toThrow(RangeError);
  });
});